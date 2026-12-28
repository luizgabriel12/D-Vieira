"use client";

import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Bot,
  Check,
  ChevronRight,
  CirclePlay,
  Clock3,
  Crown,
  Heart,
  Home,
  LayoutDashboard,
  Menu,
  MessageCircle,
  MoreHorizontal,
  Play,
  Search,
  Send,
  Sparkles,
  Star,
  TrendingUp,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

type View = "inicio" | "aprender" | "ia" | "comunidade" | "conversas" | "admin";

const lessons = [
  { title: "Degradê sem marcação", meta: "Módulo 04 • 18 min", progress: 68, tag: "Técnica", tone: "fade" },
  { title: "Tesoura sobre pente", meta: "Módulo 02 • 24 min", progress: 32, tag: "Precisão", tone: "scissor" },
  { title: "Barbearia que vende", meta: "Módulo 01 • 16 min", progress: 0, tag: "Negócio", tone: "business" },
];

const pathItems = [
  { step: "01", title: "Fundamentos", subtitle: "Base, ferramentas e postura", done: true },
  { step: "02", title: "Domínio técnico", subtitle: "Fade, tesoura e acabamento", active: true },
  { step: "03", title: "Experiência premium", subtitle: "Atendimento que fideliza" },
  { step: "04", title: "Barbearia lucrativa", subtitle: "Gestão, vendas e escala" },
];

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <button className={`brand ${compact ? "brand-compact" : ""}`} onClick={() => location.reload()} aria-label="Vieirinha Academy — início">
      <span className="brand-mark"><Crown size={18} strokeWidth={1.6} /></span>
      {!compact && <span><b>VIEIRINHA</b><small>ACADEMY</small></span>}
    </button>
  );
}

function Avatar({ size = "sm" }: { size?: "sm" | "md" | "lg" }) {
  return <span className={`avatar avatar-${size}`}><img src="/vieirinha-avatar.png" alt="Avatar do Vieirinha" /></span>;
}

function Landing({ enter }: { enter: () => void }) {
  return (
    <main className="landing">
      <header className="topbar shell">
        <Logo />
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#metodo">O método</a><a href="#trilhas">Formações</a><a href="#vieirinha">Vieirinha</a><a href="#comunidade">Comunidade</a>
        </nav>
        <div className="header-actions"><button className="text-button" onClick={enter}>Entrar</button><button className="gold-button small" onClick={enter}>Quero evoluir <ArrowRight size={15} /></button></div>
      </header>

      <section className="hero shell">
        <div className="hero-copy reveal">
          <div className="eyebrow"><span /> A NOVA GERAÇÃO DE BARBEIROS</div>
          <h1>Técnica que impressiona.<br /><em>Visão que transforma.</em></h1>
          <p>Domine o corte, construa sua marca e transforme sua barbearia em um negócio respeitado — com quem vive isso todos os dias.</p>
          <div className="hero-actions"><button className="gold-button" onClick={enter}>Começar minha evolução <ArrowRight size={17} /></button><button className="play-button"><span><Play size={14} fill="currentColor" /></span> Conheça o método</button></div>
          <div className="proof-row"><div className="face-stack"><Avatar /><span className="mini-face">JV</span><span className="mini-face">RB</span><span className="mini-face">+2k</span></div><div><div className="stars">★★★★★</div><small>Mais de 2.400 barbeiros em evolução</small></div></div>
        </div>
        <div className="hero-visual reveal delay">
          <div className="gold-orbit orbit-one" /><div className="gold-orbit orbit-two" />
          <img className="hero-avatar" src="/vieirinha-avatar.png" alt="Vieirinha, mentor da plataforma" />
          <div className="floating-card result-card"><span><TrendingUp size={17} /></span><div><b>+38%</b><small>Aumento médio no ticket</small></div></div>
          <div className="floating-card class-card"><CirclePlay size={25} fill="currentColor" /><div><b>Aula liberada</b><small>Fade: do zero ao domínio</small></div></div>
          <div className="signature">VIEIRINHA <small>Mentor & barbeiro</small></div>
        </div>
      </section>

      <section className="trust-strip"><div className="shell trust-inner"><span>10+ ANOS DE EXPERIÊNCIA</span><i /><span>CONTEÚDO SEM ENROLAÇÃO</span><i /><span>MÉTODO VALIDADO</span><i /><span>COMUNIDADE ATIVA</span></div></section>

      <section id="metodo" className="section shell intro-section">
        <div className="section-kicker">NÃO É SÓ SOBRE CORTAR CABELO</div>
        <div className="intro-grid"><h2>É sobre construir uma carreira que <em>ninguém consegue ignorar.</em></h2><div><p>A técnica abre a porta. Mas é a postura, a experiência e a visão de negócio que fazem o cliente voltar e indicar.</p><p>Aqui você aprende os três pilares que sustentam uma carreira de verdade.</p></div></div>
        <div className="pillar-grid">
          {[{n:"01",icon:<Sparkles />,title:"Técnica",text:"Execução limpa, leitura de formato e acabamento que vira sua assinatura."},{n:"02",icon:<Crown />,title:"Posicionamento",text:"Construa autoridade, comunique valor e deixe de competir por preço."},{n:"03",icon:<TrendingUp />,title:"Negócio",text:"Rotina comercial, fidelização e gestão para crescer com consistência."}].map((p)=><article className="pillar" key={p.n}><span className="pillar-number">{p.n}</span><div className="pillar-icon">{p.icon}</div><h3>{p.title}</h3><p>{p.text}</p><a href="#trilhas">Explorar pilar <ArrowRight size={14} /></a></article>)}
        </div>
      </section>

      <section id="trilhas" className="section dark-panel">
        <div className="shell">
          <div className="section-heading"><div><div className="section-kicker">FORMAÇÕES EM DESTAQUE</div><h2>Do primeiro corte à <em>barbearia cheia.</em></h2></div><button className="outline-button" onClick={enter}>Ver todas as formações <ArrowRight size={15} /></button></div>
          <div className="course-grid">
            {lessons.map((lesson, i)=><article className={`course-card course-${lesson.tone}`} key={lesson.title}><div className="course-art"><span className="course-tag">{lesson.tag}</span><span className="play-circle"><Play size={18} fill="currentColor" /></span><span className="module-number">0{i+1}</span></div><div className="course-body"><small>FORMAÇÃO VIEIRINHA</small><h3>{lesson.title}</h3><p>{i===0?"Domine transições suaves e consistentes em qualquer tipo de cabelo.":i===1?"Controle, postura e leitura para construir formas com precisão.":"Precifique, venda valor e crie uma agenda saudável."}</p><div className="course-meta"><span><BookOpen size={14} /> {8+i*2} aulas</span><span><Clock3 size={14} /> {i+2}h {i*15}min</span></div></div></article>)}
          </div>
        </div>
      </section>

      <section id="vieirinha" className="section story shell">
        <div className="story-visual"><div className="story-frame"><img src="/vieirinha-hero.png" alt="Mentor Vieirinha em uma barbearia premium" /></div><div className="experience-badge"><b>10+</b><span>ANOS<br />VIVENDO<br />BARBEARIA</span></div></div>
        <div className="story-copy"><div className="section-kicker">QUEM VAI TE GUIAR</div><h2>“Eu já estive do outro lado da cadeira.”</h2><p className="lead">Antes de ensinar, eu precisei aprender na prática: errando cortes, cobrando pouco e tentando descobrir sozinho como viver bem da profissão.</p><p>Foi construindo a Nossa Casa Barbearia que entendi: talento sem método vira cansaço. Hoje, meu compromisso é encurtar o caminho de quem leva essa profissão a sério.</p><div className="quote">“Foco, disciplina e fé. O resto é repetição bem-feita.”</div><div className="story-sign"><img src="/nossa-casa-logo.jpg" alt="Nossa Casa Barbearia D. Vieira" /><span><b>Vieirinha</b><small>Fundador da Nossa Casa Barbearia</small></span></div></div>
      </section>

      <section className="section ai-showcase shell">
        <div className="ai-copy"><div className="section-kicker">SEU MENTOR, SEMPRE POR PERTO</div><h2>Travou na técnica?<br /><em>Pergunte ao Vieirinha.</em></h2><p>Uma inteligência treinada exclusivamente nas aulas e materiais da formação. Sem respostas genéricas, sem invenção.</p><ul><li><Check /> Respostas baseadas no conteúdo das aulas</li><li><Check /> Indicação do módulo e momento exato</li><li><Check /> Histórico preservado se um especialista assumir</li></ul><button className="gold-button" onClick={enter}>Conversar com o Vieirinha IA <ArrowRight size={16} /></button></div>
        <div className="chat-preview"><div className="chat-top"><Avatar /><div><b>Vieirinha IA</b><small><i /> Online • Baseado nas aulas</small></div><Sparkles size={18} /></div><div className="chat-bubble user">Como evitar a linha marcada no degradê?</div><div className="chat-bubble bot"><Avatar /><div>O segredo está em não subir demais com a alavanca fechada. Trabalhe a linha em movimentos curtos de “C”, usando apenas o canto da lâmina.<span>Fonte: Fade Essencial • Aula 04 • 08:42</span></div></div><div className="chat-input">Pergunte sobre uma aula... <Send size={16} /></div></div>
      </section>

      <section id="comunidade" className="section community-band"><div className="shell community-inner"><div><div className="section-kicker">NINGUÉM EVOLUI SOZINHO</div><h2>Uma comunidade que fala a <em>sua língua.</em></h2><p>Compartilhe resultados, tire dúvidas, receba feedback e cresça ao lado de barbeiros que também decidiram subir o nível.</p><button className="outline-button light" onClick={enter}>Conhecer a comunidade <ArrowRight size={15} /></button></div><div className="community-cards"><article><div className="post-head"><span className="mini-face gold">MR</span><div><b>Marcos Ribeiro</b><small>Nível 3 • Profissional</small></div></div><p>Primeiro low fade depois do módulo de transições. Finalmente entendi o movimento de C! 🔥</p><div className="haircut-shot"><span>ANTES</span><span>DEPOIS</span></div><small>♥ 84 &nbsp;&nbsp; 18 comentários</small></article><article className="level-card"><Trophy /><b>Nível 4 alcançado</b><span>Mestre do Degradê</span><div><i /></div><small>1.840 / 2.000 XP</small></article></div></div></section>

      <section className="section testimonials shell"><div className="section-kicker center">QUEM APLICA, TRANSFORMA</div><h2>Resultados que falam <em>mais alto.</em></h2><div className="testimonial-grid">{[
        ["“Parei de cobrar R$ 25 e hoje meu corte vale R$ 70. A técnica me deu confiança, mas o posicionamento mudou tudo.”","Lucas Mendes","Aluno há 8 meses","+180% no ticket"],
        ["“Eu achava que precisava de mais clientes. Descobri que precisava cuidar melhor dos que já tinha.”","Rafael Costa","Aluno há 1 ano","Agenda 92% ocupada"],
        ["“A comunidade me fez acelerar. Todo dia tem alguém compartilhando algo que eu consigo aplicar na cadeira.”","Bruno Alves","Aluno há 5 meses","Nível 4 na trilha"],
      ].map((t)=><article key={t[1]}><div className="stars">★★★★★</div><p>{t[0]}</p><div className="testimonial-user"><span className="mini-face">{t[1].split(" ").map(x=>x[0]).join("")}</span><div><b>{t[1]}</b><small>{t[2]}</small></div><strong>{t[3]}</strong></div></article>)}</div></section>

      <section className="final-cta"><div className="shell"><Crown /><div className="section-kicker center">SUA PRÓXIMA FASE COMEÇA AGORA</div><h2>Você não precisa de mais motivação.<br /><em>Precisa de direção.</em></h2><p>Entre para a plataforma e tenha método, comunidade e o Vieirinha ao seu lado em cada etapa.</p><button className="gold-button" onClick={enter}>Quero fazer parte <ArrowRight size={17} /></button><small>7 dias de garantia • Acesso imediato • Cancele quando quiser</small></div></section>
      <footer className="footer shell"><Logo /><p>© 2026 Vieirinha Academy. Técnica, atitude e visão.</p><div><a href="#">Termos</a><a href="#">Privacidade</a><a href="#">Suporte</a></div></footer>
    </main>
  );
}

function Sidebar({ view, setView, close }: { view: View; setView: (v: View) => void; close?: () => void }) {
  const links: { id: View; label: string; icon: React.ReactNode }[] = [
    { id:"aprender", label:"Início", icon:<Home /> }, { id:"ia", label:"Vieirinha IA", icon:<Bot /> }, { id:"comunidade", label:"Comunidade", icon:<Users /> }, { id:"conversas", label:"Conversas", icon:<MessageCircle /> }, { id:"admin", label:"Painel admin", icon:<LayoutDashboard /> },
  ];
  return <aside className="sidebar"><Logo /><div className="nav-label">PLATAFORMA</div><nav>{links.map(l=><button className={view===l.id?"active":""} key={l.id} onClick={()=>{setView(l.id);close?.()}}>{l.icon}<span>{l.label}</span>{l.id==="conversas"&&<b>3</b>}</button>)}</nav><div className="sidebar-space"/><div className="daily-goal"><Trophy /><div><b>Meta da semana</b><small>3 de 5 aulas</small><span><i /></span></div></div><button className="profile-row"><span className="mini-face gold">LM</span><span><b>Lucas Mendes</b><small>Plano Black</small></span><MoreHorizontal /></button></aside>;
}

function AppHeader({ title, openMenu }: { title: string; openMenu: () => void }) {
  return <header className="app-header"><button className="mobile-menu" onClick={openMenu} aria-label="Abrir menu"><Menu /></button><div><small>VIEIRINHA ACADEMY</small><b>{title}</b></div><div className="app-actions"><label className="search-box"><Search /><input aria-label="Buscar" placeholder="Buscar aulas, módulos..."/><kbd>⌘ K</kbd></label><button className="icon-button"><Bell /><i /></button><span className="mini-face gold">LM</span></div></header>;
}

function Learning() {
  return <div className="page-content"><section className="welcome"><div><span className="eyebrow"><span/> SEGUNDA-FEIRA, 20 DE JULHO</span><h1>Bom dia, Lucas. <em>Bora evoluir?</em></h1><p>Você está a uma aula de bater sua meta semanal.</p></div><div className="streak"><span>🔥</span><div><b>7 dias</b><small>de sequência</small></div></div></section>
    <section className="continue-card"><div className="video-thumb course-fade"><span className="play-circle"><Play fill="currentColor"/></span><small>68% CONCLUÍDO</small></div><div><span className="content-label">CONTINUE DE ONDE PAROU</span><h2>Degradê sem marcação</h2><p>Módulo 04 • Construindo a transição perfeita</p><div className="progress"><i style={{width:"68%"}}/></div><small>12:18 de 18:04</small><button className="gold-button">Continuar aula <ArrowRight size={15}/></button></div></section>
    <section className="dashboard-grid"><div className="panel path-panel"><div className="panel-head"><div><span className="content-label">SUA JORNADA</span><h2>Trilha Profissional</h2></div><span className="progress-ring">42<small>%</small></span></div><div className="path-list">{pathItems.map(p=><div className={`path-item ${p.active?"active":""} ${p.done?"done":""}`} key={p.step}><span>{p.done?<Check/>:p.step}</span><div><b>{p.title}</b><small>{p.subtitle}</small></div>{p.active&&<em>EM ANDAMENTO</em>}<ChevronRight/></div>)}</div></div><aside className="panel rank-panel"><div className="rank-glow"><Crown/><small>SEU NÍVEL</small><b>Profissional</b><span>Nível 3</span></div><div className="xp-row"><span><b>1.240 XP</b><small>Próximo nível: 1.500 XP</small></span><strong>260 XP</strong></div><div className="progress"><i style={{width:"82%"}}/></div><button className="outline-button">Ver conquistas <Trophy size={15}/></button></aside></section>
    <section><div className="list-heading"><div><span className="content-label">RECOMENDADO PARA VOCÊ</span><h2>Continue sua evolução</h2></div><button>Ver tudo <ArrowRight/></button></div><div className="lesson-row">{lessons.map((l,i)=><article key={l.title}><div className={`lesson-art course-${l.tone}`}><span>{l.tag}</span><button aria-label={`Assistir ${l.title}`}><Play fill="currentColor"/></button></div><div><small>{l.meta}</small><h3>{l.title}</h3><div className="progress"><i style={{width:`${l.progress}%`}}/></div><span>{l.progress?`${l.progress}% concluído`:"Novo"}</span></div></article>)}</div></section>
  </div>;
}

function AiMentor() {
  const [messages,setMessages]=useState([{who:"bot",text:"Fala, Lucas! 👊 Estou aqui para tirar suas dúvidas usando o conteúdo das suas aulas. O que você quer destravar hoje?"}]);
  const [draft,setDraft]=useState("");
  const send=(e:FormEvent)=>{e.preventDefault();const text=draft.trim();if(!text)return;const answer=/degrad|fade|linha/i.test(text)?"Para apagar a linha do degradê, trabalhe com o canto da máquina e movimento curto em C. Comece com a alavanca intermediária e só feche aos poucos.":"Não encontrei essa resposta no conteúdo disponível. Posso ajudar com técnicas, atendimento e gestão abordados nas formações.";setMessages(m=>[...m,{who:"user",text},{who:"bot",text:answer}]);setDraft("")};
  return <div className="mentor-page"><div className="mentor-stage"><div className="mentor-identity"><div className="avatar-halo"><Avatar size="lg"/></div><span><i/> VIEIRINHA IA • ONLINE</span><h1>Qual é a dúvida de hoje?</h1><p>Respostas ancoradas exclusivamente no conteúdo da plataforma.</p></div><div className="mentor-chat">{messages.map((m,i)=><div className={`message ${m.who}`} key={i}>{m.who==="bot"&&<Avatar/>}<div>{m.text}{m.who==="bot"&&i>0&&<span className="source">Fonte: Fade Essencial • Aula 04</span>}</div></div>)}<form onSubmit={send}><input value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Pergunte sobre uma técnica, aula ou gestão..."/><button aria-label="Enviar"><Send/></button></form><small><Sparkles/> A IA pode errar. Confira sempre a aula indicada.</small></div></div></div>;
}

function Community() {
  return <div className="page-content"><div className="page-title"><div><span className="content-label">NOSSA COMUNIDADE</span><h1>Juntos, o nível sobe.</h1><p>Compartilhe sua evolução e aprenda com quem vive a cadeira.</p></div><button className="gold-button">+ Nova publicação</button></div><div className="community-layout"><main className="feed"><div className="compose"><span className="mini-face gold">LM</span><button>No que você está trabalhando hoje?</button><span>Foto</span><span>Dúvida</span></div>{[
    {initial:"MR",name:"Marcos Ribeiro",level:"Profissional • há 18 min",text:"Primeiro low fade depois de rever o módulo de transições. O movimento de C fez toda diferença. O que vocês melhorariam no acabamento?",visual:"fade-result",likes:84,comments:18},
    {initial:"JP",name:"João Pedro",level:"Iniciante • há 1 h",text:"Fechei meu primeiro pacote mensal hoje. A aula de recorrência mudou minha forma de apresentar valor para o cliente!",visual:"sale-result",likes:56,comments:12}
  ].map((p,i)=><article className="feed-post" key={p.name}><div className="post-head"><span className="mini-face gold">{p.initial}</span><div><b>{p.name}</b><small>{p.level}</small></div><MoreHorizontal/></div><p>{p.text}</p><div className={`post-visual ${p.visual}`}><span>{i===0?"RESULTADO DA SEMANA":"META BATIDA"}</span><b>{i===0?"Transição limpa. Acabamento preciso.":"12 novos planos recorrentes"}</b></div><div className="post-actions"><button><Heart/> {p.likes}</button><button><MessageCircle/> {p.comments} comentários</button><button><Send/> Compartilhar</button></div></article>)}</main><aside className="community-side"><div className="panel"><span className="content-label">RANKING DA SEMANA</span><h3>Quem mais evoluiu</h3>{[["1","RA","Rafael Alves","+480 XP"],["2","MC","Mateus Costa","+420 XP"],["3","LM","Lucas Mendes","+390 XP"]].map(r=><div className="ranking" key={r[0]}><b>{r[0]}</b><span className="mini-face">{r[1]}</span><span><strong>{r[2]}</strong><small>{r[3]}</small></span></div>)}</div><div className="panel challenge"><Trophy/><span className="content-label">DESAFIO DO MÊS</span><h3>Acabamento de respeito</h3><p>Publique seu melhor acabamento e marque #NivelVieirinha.</p><div className="progress"><i style={{width:"64%"}}/></div><small>128 participantes</small></div></aside></div></div>;
}

function Conversations() {
  const [human,setHuman]=useState(false); const [selected,setSelected]=useState(0);
  const people=[{name:"Marcos Ribeiro",msg:"Minha dúvida é sobre a regulagem...",time:"2 min",unread:2},{name:"André Souza",msg:"Valeu, Vieirinha! Agora entendi.",time:"18 min"},{name:"Paulo Lima",msg:"Quero saber mais sobre o plano...",time:"1 h",unread:1}];
  return <div className="conversation-page"><div className="inbox"><div className="inbox-head"><h2>Conversas</h2><button><Search/></button></div><div className="inbox-tabs"><button className="active">Todas</button><button>IA</button><button>Humano</button></div>{people.map((p,i)=><button className={`conversation-item ${selected===i?"active":""}`} onClick={()=>setSelected(i)} key={p.name}><span className="mini-face gold">{p.name.split(" ").map(x=>x[0]).join("")}</span><span><b>{p.name}</b><small>{p.msg}</small></span><em>{p.time}{p.unread&&<i>{p.unread}</i>}</em></button>)}</div><div className="live-chat"><div className="live-head"><span className="mini-face gold">MR</span><div><b>{people[selected].name}</b><small><i/> Online agora</small></div><div className={`handoff ${human?"human":""}`}><span>{human?"Atendimento humano":"IA respondendo"}</span><button onClick={()=>setHuman(!human)}>{human?"Devolver à IA":"Assumir conversa"}</button></div></div><div className="handoff-note"><Bot/> {human?"Você assumiu o atendimento. Todo o histórico foi preservado.":"Vieirinha IA está atendendo automaticamente com base nas aulas."}</div><div className="live-messages"><div className="date-label">HOJE, 14:32</div><div className="message user"><div>Fala, Vieirinha! Minha dúvida é sobre a regulagem da máquina no fade.</div></div><div className="message bot"><Avatar/><div>Fala, Marcos! Pode mandar. Em qual etapa da transição você está sentindo dificuldade?</div></div><div className="message user"><div>Quando fecho a alavanca fica uma linha. Como tiro sem subir demais?</div></div><div className="message bot"><Avatar/><div>Use primeiro a posição intermediária e trabalhe só o canto da lâmina, em movimento curto de C. Depois feche aos poucos.<span className="source">Fade Essencial • Aula 04 • 08:42</span></div></div></div><div className="agent-reply"><button>＋</button><input placeholder={human?"Responder como especialista...":"Assuma a conversa para responder"} disabled={!human}/><button disabled={!human}><Send/></button></div></div><aside className="contact-card"><div className="contact-profile"><span className="mini-face gold">MR</span><h3>{people[selected].name}</h3><small>Aluno desde março de 2026</small></div><div className="contact-info"><span>PLANO <b>Black anual</b></span><span>NÍVEL <b>Profissional • Nível 3</b></span><span>PROGRESSO <b>42% da trilha</b></span><span>ÚLTIMA COMPRA <b>R$ 597,00</b></span></div><button className="outline-button">Ver perfil completo</button></aside></div>;
}

function Admin() {
  return <div className="page-content"><div className="page-title"><div><span className="content-label">VISÃO GERAL</span><h1>O negócio em tempo real.</h1><p>Performance da plataforma nos últimos 30 dias.</p></div><button className="outline-button">Últimos 30 dias⌄</button></div><div className="metric-grid">{[["Receita","R$ 84.260","+18,4%",<TrendingUp/>],["Novos alunos","142","+12,8%",<Users/>],["Alunos ativos","1.864","+6,2%",<BookOpen/>],["Retenção","92,4%","+2,1%",<Heart/>]].map(m=><article key={m[0]}><span>{m[3]}</span><small>{m[0]}</small><b>{m[1]}</b><em>{m[2]} ↗</em></article>)}</div><div className="admin-grid"><section className="panel chart-panel"><div className="panel-head"><div><span className="content-label">RECEITA</span><h2>Crescimento mensal</h2></div><b>R$ 84.260</b></div><div className="bar-chart">{[38,50,44,62,58,72,68,86,76,92,88,100].map((h,i)=><i key={i} style={{height:`${h}%`}}><span>{["Ago","Set","Out","Nov","Dez","Jan","Fev","Mar","Abr","Mai","Jun","Jul"][i]}</span></i>)}</div></section><section className="panel"><div className="panel-head"><div><span className="content-label">ENGAJAMENTO</span><h2>Aulas mais assistidas</h2></div><MoreHorizontal/></div>{[["Degradê sem marcação","1.284 views","82%"],["Precificação sem medo","986 views","74%"],["Experiência premium","842 views","68%"],["Tesoura sobre pente","724 views","57%"]].map((r,i)=><div className="content-rank" key={r[0]}><b>0{i+1}</b><span><strong>{r[0]}</strong><small>{r[1]}</small></span><em>{r[2]}</em></div>)}</section></div><section className="panel recent-panel"><div className="panel-head"><div><span className="content-label">ATIVIDADE RECENTE</span><h2>Últimas matrículas</h2></div><button>Ver todos <ArrowRight/></button></div>{[["Diego Martins","Plano Black anual","R$ 597,00","Agora"],["Fábio Lima","Formação Fade","R$ 197,00","8 min"],["Carlos Santos","Plano Black mensal","R$ 69,90","22 min"]].map(r=><div className="student-row" key={r[0]}><span className="mini-face gold">{r[0].split(" ").map(x=>x[0]).join("")}</span><span><b>{r[0]}</b><small>{r[1]}</small></span><strong>{r[2]}</strong><small>{r[3]}</small></div>)}</section></div>;
}

export default function HomePage() {
  const [view,setView]=useState<View>("inicio"); const [menu,setMenu]=useState(false);
  const title=useMemo(()=>({aprender:"Minha evolução",ia:"Vieirinha IA",comunidade:"Comunidade",conversas:"Conversas",admin:"Painel administrativo",inicio:"Início"}[view]),[view]);
  if(view==="inicio") return <Landing enter={()=>setView("aprender")}/>;
  return <div className="app-shell"><div className={`mobile-overlay ${menu?"show":""}`} onClick={()=>setMenu(false)}/><div className={`sidebar-wrap ${menu?"show":""}`}><button className="close-menu" onClick={()=>setMenu(false)}><X/></button><Sidebar view={view} setView={setView} close={()=>setMenu(false)}/></div><AppHeader title={title} openMenu={()=>setMenu(true)}/><div className="app-main">{view==="aprender"&&<Learning/>}{view==="ia"&&<AiMentor/>}{view==="comunidade"&&<Community/>}{view==="conversas"&&<Conversations/>}{view==="admin"&&<Admin/>}</div></div>;
}
