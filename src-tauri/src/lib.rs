// Audivise Estúdio, marco 3: shell Tauri 2 (ADR-004, ADR-023).
// Arquitetado por Eliezer Tavares de Oliveira. Licença GPLv3.
//
// O núcleo nativo obedece ao mesmo contrato verificável de
// studio/gravacao.js e studio/captura.js: máquina de estados
// parado, gravando, pausado; fontes tela, webcam e microfone;
// cada ação devolve a chave de anúncio nos sete idiomas
// (ADR-006, ADR-015); o áudio do sistema exclui o processo do
// NVDA (ADR-022). Nada é retirado (ADR-021).

use serde::Serialize;
use std::collections::BTreeSet;
use std::sync::Mutex;

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum Estado {
    Parado,
    Gravando,
    Pausado,
}

impl Estado {
    pub fn nome(&self) -> &'static str {
        match self {
            Estado::Parado => "parado",
            Estado::Gravando => "gravando",
            Estado::Pausado => "pausado",
        }
    }
}

/// Transição pura: devolve o novo estado e a chave de anúncio,
/// ou a chave de erro quando a ação não cabe no estado atual.
pub fn transicionar(estado: Estado, acao: &str) -> (Estado, &'static str) {
    match (estado, acao) {
        (Estado::Parado, "iniciar") => (Estado::Gravando, "gravacaoIniciada"),
        (Estado::Gravando, "pausar") => (Estado::Pausado, "gravacaoPausada"),
        (Estado::Pausado, "retomar") => (Estado::Gravando, "gravacaoRetomada"),
        (Estado::Gravando, "parar") | (Estado::Pausado, "parar") => {
            (Estado::Parado, "gravacaoParada")
        }
        _ => (estado, "erroTransicao"),
    }
}

pub const FONTES: [&str; 3] = ["tela", "webcam", "microfone"];
pub const PROCESSO_LEITOR_TELA: &str = "nvda.exe";

pub struct Estudio {
    estado: Mutex<Estado>,
    fontes: Mutex<BTreeSet<&'static str>>,
}

impl Default for Estudio {
    fn default() -> Self {
        Self {
            estado: Mutex::new(Estado::Parado),
            fontes: Mutex::new(FONTES.into_iter().collect()),
        }
    }
}

#[derive(Serialize)]
pub struct Resposta {
    pub ok: bool,
    pub estado: &'static str,
    pub chave: &'static str,
}

#[tauri::command]
fn agir_gravacao(estudio: tauri::State<'_, Estudio>, acao: String) -> Resposta {
    let mut estado = estudio.estado.lock().expect("estado do estúdio");
    let (novo, chave) = transicionar(*estado, &acao);
    *estado = novo;
    Resposta {
        ok: chave != "erroTransicao",
        estado: novo.nome(),
        chave,
    }
}

#[tauri::command]
fn alternar_fonte(
    estudio: tauri::State<'_, Estudio>,
    fonte: String,
    ativa: bool,
) -> Resposta {
    let estado = *estudio.estado.lock().expect("estado do estúdio");
    let conhecida = FONTES.iter().find(|f| **f == fonte);
    match conhecida {
        Some(fonte) => {
            let mut fontes = estudio.fontes.lock().expect("fontes do estúdio");
            if ativa {
                fontes.insert(fonte);
            } else {
                fontes.remove(fonte);
            }
            Resposta {
                ok: true,
                estado: estado.nome(),
                chave: if ativa { "fonteAtivada" } else { "fonteDesativada" },
            }
        }
        None => Resposta {
            ok: false,
            estado: estado.nome(),
            chave: "erroTransicao",
        },
    }
}

#[tauri::command]
fn estado_atual(estudio: tauri::State<'_, Estudio>) -> Resposta {
    let estado = *estudio.estado.lock().expect("estado do estúdio");
    Resposta {
        ok: true,
        estado: estado.nome(),
        chave: "estadoAtual",
    }
}

/// Plano de captura Windows do marco 2 (ADR-022), exposto para a
/// interface conferir antes de gravar: a voz do NVDA fica fora.
#[tauri::command]
fn plano_captura() -> serde_json::Value {
    serde_json::json!({
        "video": { "api": "Windows Graphics Capture", "fonte": "tela" },
        "webcam": { "api": "Media Foundation", "fonte": "webcam" },
        "microfone": { "api": "WASAPI captura", "fonte": "microfone" },
        "audioSistema": {
            "api": "WASAPI loopback por processo",
            "modo": "excluir processo",
            "excluirProcessos": [PROCESSO_LEITOR_TELA],
            "vozLeitorTelaCapturada": false
        }
    })
}

pub fn run() {
    tauri::Builder::default()
        .manage(Estudio::default())
        .invoke_handler(tauri::generate_handler![
            agir_gravacao,
            alternar_fonte,
            estado_atual,
            plano_captura
        ])
        .run(tauri::generate_context!())
        .expect("erro ao executar a interface Tauri do Audivise Estúdio");
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn ciclo_completo_anuncia_cada_acao() {
        let (e, c) = transicionar(Estado::Parado, "iniciar");
        assert_eq!((e, c), (Estado::Gravando, "gravacaoIniciada"));
        let (e, c) = transicionar(e, "pausar");
        assert_eq!((e, c), (Estado::Pausado, "gravacaoPausada"));
        let (e, c) = transicionar(e, "retomar");
        assert_eq!((e, c), (Estado::Gravando, "gravacaoRetomada"));
        let (e, c) = transicionar(e, "parar");
        assert_eq!((e, c), (Estado::Parado, "gravacaoParada"));
    }

    #[test]
    fn transicao_invalida_mantem_estado_e_anuncia_erro() {
        let (e, c) = transicionar(Estado::Parado, "pausar");
        assert_eq!((e, c), (Estado::Parado, "erroTransicao"));
    }

    #[test]
    fn plano_exclui_o_processo_do_nvda() {
        let plano = plano_captura();
        assert_eq!(
            plano["audioSistema"]["excluirProcessos"][0],
            PROCESSO_LEITOR_TELA
        );
        assert_eq!(plano["audioSistema"]["vozLeitorTelaCapturada"], false);
    }

    #[test]
    fn fontes_sao_tela_webcam_e_microfone() {
        assert_eq!(FONTES, ["tela", "webcam", "microfone"]);
    }
}
