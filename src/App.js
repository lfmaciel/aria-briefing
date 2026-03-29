import { useState } from "react";

const sections = [
  {
    id: 1,
    title: "01 | Diagnóstico do Negócio",
    icon: "◈",
    fields: [
      { id: "nome_negocio", label: "Nome do negócio", type: "text", placeholder: "Ex: Clínica Bem Estar" },
      { id: "segmento", label: "Segmento de atuação", type: "text", placeholder: "Ex: Psicologia Clínica, Varejo, Consultoria B2B..." },
      { id: "tempo_mercado", label: "Há quanto tempo o negócio existe?", type: "text", placeholder: "Ex: 3 anos" },
      { id: "produtos_servicos", label: "Produtos e/ou serviços oferecidos", type: "textarea", placeholder: "Descreva todos os serviços ou produtos que você oferece" },
      { id: "canais_venda", label: "Canais de venda atuais", type: "text", placeholder: "Ex: Instagram, indicação, site, WhatsApp..." },
      { id: "menor_demanda", label: "Produto ou serviço com menor demanda", type: "text", placeholder: "Qual serviço/produto vende menos?" },
      { id: "midias_sociais", label: "Presença atual nas mídias sociais", type: "textarea", placeholder: "Quais plataformas usa? Quantos seguidores? Nível de engajamento? Padrão visual? Constância de posts?" },
      { id: "pontos_fortes", label: "Pontos fortes do negócio", type: "textarea", placeholder: "O que você faz bem? Quais são seus diferenciais?" },
      { id: "fraquezas", label: "Principais fraquezas ou dificuldades", type: "textarea", placeholder: "Seja honesto. Onde o negócio tropeça ou está estagnado?" },
    ],
  },
  {
    id: 2,
    title: "02 | Benchmarking",
    icon: "◉",
    fields: [
      { id: "concorrente1", label: "Concorrente / Referência 1", type: "textarea", placeholder: "Nome, plataformas usadas, identidade visual, tipo de conteúdo, linguagem, frequência de posts, engajamento aparente, diferenciais percebidos" },
      { id: "concorrente2", label: "Concorrente / Referência 2", type: "textarea", placeholder: "Nome, plataformas usadas, identidade visual, tipo de conteúdo, linguagem, frequência de posts, engajamento aparente, diferenciais percebidos" },
      { id: "concorrente3", label: "Concorrente / Referência 3 (opcional)", type: "textarea", placeholder: "Nome, plataformas usadas, identidade visual, tipo de conteúdo, linguagem, frequência de posts, engajamento aparente, diferenciais percebidos" },
    ],
  },
  {
    id: 3,
    title: "03 | Objetivos",
    icon: "◎",
    fields: [
      { id: "objetivo_digital", label: "O que você quer alcançar com a presença digital?", type: "textarea", placeholder: "Ex: atrair novos clientes, aumentar autoridade, vender um produto digital..." },
      { id: "prazo_resultados", label: "Prazo desejado para ver resultados", type: "text", placeholder: "Ex: 3 meses, 6 meses..." },
      { id: "problema_principal", label: "Principal problema que a estratégia precisa resolver", type: "textarea", placeholder: "Qual é a dor número 1 do seu negócio hoje?" },
      { id: "metricas_atuais", label: "Métricas que você já acompanha (se alguma)", type: "text", placeholder: "Ex: seguidores, alcance, taxa de conversão... ou 'nenhuma'" },
    ],
  },
  {
    id: 4,
    title: "04 | Buyer Persona",
    icon: "◇",
    fields: [
      { id: "genero_publico", label: "Gênero predominante do público", type: "text", placeholder: "Ex: Majoritariamente feminino, 60/40 fem/masc..." },
      { id: "faixa_etaria", label: "Faixa etária", type: "text", placeholder: "Ex: 28 a 45 anos" },
      { id: "escolaridade", label: "Escolaridade", type: "text", placeholder: "Ex: Ensino superior completo" },
      { id: "regiao", label: "Cidade / Região", type: "text", placeholder: "Ex: Salvador-BA, grandes centros urbanos..." },
      { id: "estado_civil", label: "Estado civil e composição familiar", type: "text", placeholder: "Ex: Casados, filhos pequenos..." },
      { id: "profissao_rotina", label: "Profissão e rotina do cliente ideal", type: "textarea", placeholder: "O que ele faz? Como é o dia a dia dele?" },
      { id: "objetivos_vida", label: "Objetivos de vida, dores e frustrações", type: "textarea", placeholder: "O que ele quer conquistar? O que o impede? O que o frustra?" },
      { id: "comportamento_digital", label: "Comportamento digital", type: "textarea", placeholder: "Quais redes usa? Que formatos consome? Que assuntos acompanha online?" },
      { id: "visao_empresa", label: "Por que ele escolheria você?", type: "textarea", placeholder: "Como seu produto/serviço resolve um problema real dele? O que ele mais valoriza na experiência de compra?" },
    ],
  },
  {
    id: 5,
    title: "05 | Brand Persona",
    icon: "◆",
    fields: [
      { id: "adjetivos_marca", label: "3 a 5 adjetivos que representam a personalidade da marca", type: "text", placeholder: "Ex: empática, direta, acolhedora, técnica, transformadora" },
      { id: "essencia_marca", label: "Essência da marca em uma frase curta", type: "text", placeholder: "Ex: Transformar histórias através da escuta ativa" },
      { id: "promessa_marca", label: "Promessa que a marca faz para os clientes", type: "text", placeholder: "Ex: Ajudar você a entender e transformar seus padrões" },
      { id: "missao", label: "Missão do negócio além do lucro", type: "textarea", placeholder: "Por que esse negócio existe? O que ele quer mudar no mundo?" },
      { id: "formalidade", label: "Nível de formalidade desejado", type: "text", placeholder: "Ex: mais informal e próximo, ou formal e técnico?" },
      { id: "referencias_admira", label: "Marcas ou personalidades que você admira e por quê", type: "textarea", placeholder: "Ex: Admiro X pelo posicionamento, Y pela comunicação direta..." },
    ],
  },
  {
    id: 6,
    title: "06 | Mídias Sociais",
    icon: "○",
    fields: [
      { id: "plataformas_uso", label: "Plataformas que já usa ou cogita usar", type: "text", placeholder: "Ex: Instagram, TikTok, YouTube, LinkedIn..." },
      { id: "capacidade_producao", label: "Capacidade de produção de conteúdo", type: "textarea", placeholder: "Tem equipe? Faz sozinho? Tem fotógrafo ou videomaker disponível?" },
      { id: "tempo_semanal", label: "Quanto tempo por semana pode dedicar às mídias?", type: "text", placeholder: "Ex: 3 horas por semana" },
      { id: "preferencias_plataformas", label: "Preferência ou aversão a alguma plataforma", type: "text", placeholder: "Ex: não quero fazer TikTok, prefiro Instagram..." },
    ],
  },
  {
    id: 7,
    title: "07 | Indicadores (KPIs)",
    icon: "▣",
    fields: [
      { id: "metricas_hoje", label: "Você já acompanha alguma métrica hoje?", type: "text", placeholder: "Ex: seguidores, alcance, cliques no link... ou 'nenhuma'" },
      { id: "resultado_bom", label: "O que você considera um 'resultado bom' em termos concretos?", type: "textarea", placeholder: "Ex: 5 novos pacientes por mês vindos do Instagram" },
      { id: "ferramentas_analise", label: "Tem acesso a ferramentas de análise?", type: "text", placeholder: "Ex: Meta Business Suite, Google Analytics, nenhuma..." },
    ],
  },
  {
    id: 8,
    title: "08 | Mapa de Tópicos",
    icon: "▤",
    fields: [
      { id: "conteudo_publico", label: "Que tipo de conteúdo seu público consome online?", type: "textarea", placeholder: "Na sua visão, o que as pessoas do seu nicho buscam ver nas redes?" },
      { id: "conteudo_concorrentes", label: "Quais assuntos os concorrentes mais exploram?", type: "textarea", placeholder: "O que você vê sendo publicado com frequência no seu segmento?" },
      { id: "comunicar_vender", label: "O que sua empresa precisa comunicar e vender prioritariamente?", type: "textarea", placeholder: "Quais mensagens ou serviços precisam aparecer mais no seu conteúdo?" },
    ],
  },
  {
    id: 9,
    title: "09 | Calendário Editorial",
    icon: "▦",
    fields: [
      { id: "dias_post", label: "Quantos dias por semana consegue postar consistentemente?", type: "text", placeholder: "Ex: 3 dias por semana" },
      { id: "capacidade_formatos", label: "Capacidade de produção por formato", type: "text", placeholder: "Ex: consigo fazer vídeo curto e imagem, não faço texto longo" },
      { id: "mes_referencia", label: "Mês de referência para o calendário", type: "text", placeholder: "Ex: Abril de 2025" },
      { id: "datas_eventos", label: "Datas comemorativas ou eventos relevantes nesse mês", type: "textarea", placeholder: "Ex: Dia Mundial da Saúde (7/4), aniversário do consultório..." },
    ],
  },
  {
    id: 10,
    title: "10 | Identidade Visual",
    icon: "◐",
    fields: [
      { id: "tem_identidade", label: "A marca já tem logotipo, paleta e fontes definidas?", type: "text", placeholder: "Sim ou Não" },
      { id: "cores_fontes", label: "Se sim: cores principais, secundárias e fontes usadas", type: "textarea", placeholder: "Ex: laranja #E87722, branco, fonte Montserrat Bold para títulos" },
      { id: "estilo_visual", label: "Estilo visual admirado", type: "text", placeholder: "Ex: minimalista, vibrante, elegante, descontraído, corporativo..." },
      { id: "tipo_imagens", label: "As imagens vão mostrar o quê?", type: "text", placeholder: "Ex: produtos, pessoas, lugares, ilustrações ou combinação" },
    ],
  },
  {
    id: 11,
    title: "11 | Conteúdo",
    icon: "◑",
    fields: [
      { id: "quem_produz", label: "Quem vai produzir o conteúdo?", type: "text", placeholder: "Ex: eu mesmo, tenho uma assistente, vou contratar um social media..." },
      { id: "facilidade_formato", label: "Facilidade com qual formato?", type: "text", placeholder: "Ex: prefiro vídeo falando, não me sinto bem na frente da câmera, prefiro texto..." },
      { id: "nao_quer_fazer", label: "Algum tipo de conteúdo que definitivamente não quer fazer?", type: "text", placeholder: "Ex: não quero fazer dancinhas, não quero aparecer em vídeo..." },
      { id: "cases_depoimentos", label: "Tem cases, depoimentos ou histórias de sucesso?", type: "textarea", placeholder: "Descreva brevemente. Se não tiver, escreva 'não tenho ainda'" },
    ],
  },
  {
    id: 12,
    title: "12 | Interatividade",
    icon: "◒",
    fields: [
      { id: "quem_gerencia", label: "Quem vai gerenciar comentários e mensagens?", type: "text", placeholder: "Ex: eu mesmo, minha assistente..." },
      { id: "tempo_resposta", label: "Qual tempo de resposta consegue manter?", type: "text", placeholder: "Ex: respondo em até 2 horas durante o horário comercial" },
      { id: "crises_anteriores", label: "Já teve situações de comentários negativos ou crises?", type: "textarea", placeholder: "Descreva brevemente como foi e como lidou. Se não teve, escreva 'não'" },
      { id: "percepcao_atendimento", label: "Como quer ser percebido no atendimento online?", type: "text", placeholder: "Ex: próximo e humano, profissional e técnico, rápido e objetivo..." },
    ],
  },
  {
    id: 13,
    title: "13 | Avaliação de Desempenho",
    icon: "◓",
    fields: [
      { id: "frequencia_analise", label: "Com que frequência pode analisar os resultados?", type: "text", placeholder: "Ex: semanalmente, uma vez por mês..." },
      { id: "apoio_dados", label: "Tem alguém que vai ajudar a interpretar os dados?", type: "text", placeholder: "Ex: farei sozinho, tenho uma agência parceira, tenho assistente..." },
      { id: "sinal_revisao", label: "O que faria você entender que a estratégia precisa ser revisada?", type: "textarea", placeholder: "Ex: se não gerar nenhum novo cliente em 2 meses, se o engajamento cair..." },
    ],
  },
];

export default function ARIABriefing() {
  const [formData, setFormData] = useState({});
  const [activeSection, setActiveSection] = useState(1);
  const [completed, setCompleted] = useState({});
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleChange = (fieldId, value) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }));
  };

  const handleSectionComplete = (sectionId) => {
    setCompleted((prev) => ({ ...prev, [sectionId]: true }));
    if (sectionId < 13) {
      setActiveSection(sectionId + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isSectionFilled = (section) => {
    const required = section.fields.filter((f) => !f.label.includes("opcional"));
    return required.every((f) => formData[f.id] && formData[f.id].trim() !== "");
  };

  const generateOutput = () => {
    let output = `# BRIEFING COMPLETO — CONSULTORIA ARIA\n`;
    output += `Gerado em: ${new Date().toLocaleDateString("pt-BR")}\n\n`;
    output += `Cole este briefing em uma nova conversa com a ARIA para receber seu Relatório de Estruturação Digital completo.\n\n`;
    output += `---\n\n`;
    sections.forEach((section) => {
      output += `## ${section.title}\n\n`;
      section.fields.forEach((field) => {
        const value = formData[field.id] || "(não preenchido)";
        output += `**${field.label}:**\n${value}\n\n`;
      });
      output += `---\n\n`;
    });
    return output;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateOutput());
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const totalFields = sections.flatMap((s) => s.fields).length;
  const filledFields = sections.flatMap((s) => s.fields).filter((f) => formData[f.id] && formData[f.id].trim() !== "").length;
  const progress = Math.round((filledFields / totalFields) * 100);

  const inputStyle = {
    width: "100%",
    background: "#141414",
    border: "1px solid #2a2a2a",
    borderRadius: "4px",
    color: "#e8e0d4",
    fontSize: "15px",
    padding: "12px 14px",
    fontFamily: "'Georgia', serif",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  };

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#0d0d0d", minHeight: "100vh", color: "#e8e0d4" }}>

      {/* Header */}
      <div style={{
        borderBottom: "1px solid #1e1e1e",
        padding: "20px 24px",
        position: "sticky", top: 0, zIndex: 100,
        background: "#0d0d0d",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: "16px"
      }}>
        <div>
          <div style={{ fontSize: "10px", letterSpacing: "0.25em", color: "#6a5a4a", textTransform: "uppercase", marginBottom: "2px" }}>
            Consultoria de Estruturação Digital
          </div>
          <div style={{ fontSize: "20px", color: "#e8e0d4", letterSpacing: "0.05em" }}>
            ARIA <span style={{ color: "#c8a96e", fontSize: "13px" }}>— Briefing do Cliente</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "10px", color: "#6a5a4a", letterSpacing: "0.15em", marginBottom: "5px" }}>PREENCHIMENTO</div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "100px", height: "2px", background: "#2a2a2a", borderRadius: "2px" }}>
                <div style={{ width: `${progress}%`, height: "100%", background: "#c8a96e", borderRadius: "2px", transition: "width 0.4s ease" }} />
              </div>
              <span style={{ fontSize: "12px", color: "#c8a96e", fontFamily: "monospace" }}>{progress}%</span>
            </div>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "1px solid #2a2a2a", color: "#c8a96e", padding: "6px 10px", cursor: "pointer", borderRadius: "3px", fontSize: "13px", display: "block" }}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile dropdown nav */}
      {menuOpen && (
        <div style={{ background: "#111", borderBottom: "1px solid #2a2a2a", padding: "8px 0", zIndex: 99 }}>
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => { setActiveSection(section.id); setMenuOpen(false); window.scrollTo({ top: 0 }); }}
              style={{
                display: "flex", alignItems: "center", gap: "10px",
                padding: "10px 24px", width: "100%", textAlign: "left",
                background: activeSection === section.id ? "#1a1a1a" : "transparent",
                border: "none", borderLeft: activeSection === section.id ? "2px solid #c8a96e" : "2px solid transparent",
                color: activeSection === section.id ? "#e8e0d4" : "#5a5048",
                cursor: "pointer", fontSize: "12px", letterSpacing: "0.04em",
                fontFamily: "'Georgia', serif",
              }}
            >
              <span style={{ color: completed[section.id] ? "#c8a96e" : "#3a3530" }}>
                {completed[section.id] ? "✓" : section.icon}
              </span>
              {section.title}
            </button>
          ))}
        </div>
      )}

      <div style={{ display: "flex", maxWidth: "1100px", margin: "0 auto", padding: "0 20px" }}>

        {/* Sidebar — desktop only */}
        <div style={{ width: "210px", flexShrink: 0, padding: "32px 0", position: "sticky", top: "72px", alignSelf: "flex-start", height: "fit-content" }}>
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => { setActiveSection(section.id); window.scrollTo({ top: 0 }); }}
              style={{
                display: "flex", alignItems: "center", gap: "10px",
                padding: "9px 12px", width: "100%", textAlign: "left",
                background: activeSection === section.id ? "#1a1a1a" : "transparent",
                border: "none", borderLeft: activeSection === section.id ? "2px solid #c8a96e" : "2px solid transparent",
                color: activeSection === section.id ? "#e8e0d4" : "#4a4038",
                cursor: "pointer", transition: "all 0.2s ease",
                fontSize: "11px", letterSpacing: "0.04em",
                borderRadius: "0 4px 4px 0", fontFamily: "'Georgia', serif",
              }}
            >
              <span style={{ color: completed[section.id] ? "#c8a96e" : activeSection === section.id ? "#c8a96e" : "#3a3530", fontSize: "12px", flexShrink: 0 }}>
                {completed[section.id] ? "✓" : section.icon}
              </span>
              <span style={{ lineHeight: 1.3 }}>{section.title}</span>
            </button>
          ))}
        </div>

        {/* Main form */}
        <div style={{ flex: 1, padding: "40px 0 60px 40px" }}>
          {sections.map((section) => (
            <div key={section.id} style={{ display: activeSection === section.id ? "block" : "none" }}>

              <div style={{ marginBottom: "36px" }}>
                <div style={{ fontSize: "10px", letterSpacing: "0.25em", color: "#c8a96e", textTransform: "uppercase", marginBottom: "6px" }}>
                  Etapa {section.id} de 13
                </div>
                <h2 style={{ fontSize: "22px", fontWeight: "normal", color: "#e8e0d4", margin: 0, letterSpacing: "0.02em" }}>
                  {section.title.replace(/^\d+ \| /, "")}
                </h2>
                <div style={{ width: "36px", height: "1px", background: "#c8a96e", marginTop: "10px" }} />
              </div>

              {section.fields.map((field) => (
                <div key={field.id} style={{ marginBottom: "26px" }}>
                  <label style={{ display: "block", fontSize: "11px", letterSpacing: "0.1em", color: "#8a7a6a", textTransform: "uppercase", marginBottom: "7px" }}>
                    {field.label}
                  </label>
                  {field.type === "textarea" ? (
                    <textarea
                      value={formData[field.id] || ""}
                      onChange={(e) => handleChange(field.id, e.target.value)}
                      placeholder={field.placeholder}
                      rows={4}
                      style={{ ...inputStyle, resize: "vertical", lineHeight: "1.6" }}
                      onFocus={(e) => (e.target.style.borderColor = "#c8a96e")}
                      onBlur={(e) => (e.target.style.borderColor = "#2a2a2a")}
                    />
                  ) : (
                    <input
                      type="text"
                      value={formData[field.id] || ""}
                      onChange={(e) => handleChange(field.id, e.target.value)}
                      placeholder={field.placeholder}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "#c8a96e")}
                      onBlur={(e) => (e.target.style.borderColor = "#2a2a2a")}
                    />
                  )}
                </div>
              ))}

              {/* Navigation buttons */}
              <div style={{ display: "flex", gap: "12px", marginTop: "40px", flexWrap: "wrap" }}>
                {activeSection > 1 && (
                  <button
                    onClick={() => { setActiveSection(activeSection - 1); window.scrollTo({ top: 0 }); }}
                    style={{
                      padding: "12px 22px", background: "transparent",
                      border: "1px solid #2a2a2a", color: "#7a6a5a",
                      fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase",
                      cursor: "pointer", borderRadius: "3px", fontFamily: "'Georgia', serif",
                    }}
                  >
                    ← Voltar
                  </button>
                )}

                {activeSection < 13 ? (
                  <button
                    onClick={() => handleSectionComplete(section.id)}
                    style={{
                      padding: "12px 30px",
                      background: isSectionFilled(section) ? "#c8a96e" : "#1e1a16",
                      border: "none",
                      color: isSectionFilled(section) ? "#0d0d0d" : "#4a4038",
                      fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase",
                      cursor: isSectionFilled(section) ? "pointer" : "not-allowed",
                      borderRadius: "3px", fontFamily: "'Georgia', serif", fontWeight: "bold",
                      transition: "background 0.2s",
                    }}
                  >
                    Avançar →
                  </button>
                ) : (
                  <button
                    onClick={handleCopy}
                    style={{
                      padding: "14px 32px",
                      background: copied ? "#3a6a4a" : "#c8a96e",
                      border: "none", color: "#0d0d0d",
                      fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase",
                      cursor: "pointer", borderRadius: "3px", fontFamily: "'Georgia', serif", fontWeight: "bold",
                      transition: "background 0.3s",
                    }}
                  >
                    {copied ? "✓ Copiado!" : "Copiar Briefing Completo"}
                  </button>
                )}
              </div>

              {/* Final instructions */}
              {activeSection === 13 && (
                <div style={{
                  marginTop: "28px", padding: "20px", background: "#111",
                  border: "1px solid #2a2520", borderRadius: "4px",
                  borderLeft: "3px solid #c8a96e"
                }}>
                  <div style={{ fontSize: "10px", letterSpacing: "0.2em", color: "#c8a96e", textTransform: "uppercase", marginBottom: "8px" }}>
                    Próximo passo
                  </div>
                  <p style={{ fontSize: "13px", color: "#7a6a5a", lineHeight: "1.7", margin: 0 }}>
                    Clique em <strong style={{ color: "#e8e0d4" }}>Copiar Briefing Completo</strong> e cole o conteúdo diretamente em uma nova conversa com a ARIA. O relatório completo de Estruturação Digital será gerado automaticamente, sem necessidade de perguntas adicionais.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        borderTop: "1px solid #1a1a1a", padding: "18px 24px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        color: "#2e2822", fontSize: "10px", letterSpacing: "0.15em",
        flexWrap: "wrap", gap: "8px",
      }}>
        <span>ARIA — Estruturação Digital</span>
        <span>{filledFields} / {totalFields} campos preenchidos</span>
      </div>
    </div>
  );
}
