import { useState, useEffect, useRef } from "react";

const categories = [
  {
    id: "igualdade",
    label: "Igualdade",
    icon: "⚖️",
    color: "from-violet-600 to-purple-700",
    bg: "bg-violet-50",
    border: "border-violet-300",
    badge: "bg-violet-600",
    text: "text-violet-700",
    incisos: ["I", "II", "XLI"],
  },
  {
    id: "liberdade",
    label: "Liberdades",
    icon: "🕊️",
    color: "from-blue-500 to-cyan-600",
    bg: "bg-blue-50",
    border: "border-blue-300",
    badge: "bg-blue-600",
    text: "text-blue-700",
    incisos: ["IV", "V", "VI", "VII", "VIII", "IX", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"],
  },
  {
    id: "seguranca",
    label: "Segurança",
    icon: "🛡️",
    color: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50",
    border: "border-emerald-300",
    badge: "bg-emerald-600",
    text: "text-emerald-700",
    incisos: ["III", "X", "XI", "XII", "XXXIII", "XXXIV", "XXXV", "XXXVI", "XXXVII", "XXXVIII"],
  },
  {
    id: "propriedade",
    label: "Propriedade",
    icon: "🏠",
    color: "from-amber-500 to-orange-600",
    bg: "bg-amber-50",
    border: "border-amber-300",
    badge: "bg-amber-600",
    text: "text-amber-700",
    incisos: ["XXII", "XXIII", "XXIV", "XXV", "XXVI", "XXVII", "XXVIII", "XXIX", "XXX", "XXXI", "XXXII"],
  },
  {
    id: "penal",
    label: "Direito Penal",
    icon: "⚖️",
    color: "from-rose-500 to-red-600",
    bg: "bg-rose-50",
    border: "border-rose-300",
    badge: "bg-rose-600",
    text: "text-rose-700",
    incisos: ["XXXIX", "XL", "XLII", "XLIII", "XLIV", "XLV", "XLVI", "XLVII", "XLVIII", "XLIX", "L", "LI", "LII"],
  },
  {
    id: "processo",
    label: "Garantias Processuais",
    icon: "📋",
    color: "from-indigo-500 to-blue-700",
    bg: "bg-indigo-50",
    border: "border-indigo-300",
    badge: "bg-indigo-600",
    text: "text-indigo-700",
    incisos: ["LIII", "LIV", "LV", "LVI", "LVII", "LVIII", "LIX", "LX", "LXI", "LXII", "LXIII", "LXIV", "LXV", "LXVI", "LXVII", "LXVIII", "LXIX", "LXX", "LXXI", "LXXII", "LXXIII", "LXXIV", "LXXV", "LXXVI", "LXXVII", "LXXVIII"],
  },
];

const incisos = [
  { num: "I", text: "Homens e mulheres são iguais em direitos e obrigações, nos termos desta Constituição.", categoria: "igualdade", icon: "👫", keywords: ["igualdade de gênero", "direitos", "obrigações"] },
  { num: "II", text: "Ninguém será obrigado a fazer ou deixar de fazer alguma coisa senão em virtude de lei.", categoria: "igualdade", icon: "📜", keywords: ["legalidade", "lei", "obrigação"] },
  { num: "III", text: "Ninguém será submetido a tortura nem a tratamento desumano ou degradante.", categoria: "seguranca", icon: "🚫", keywords: ["tortura", "tratamento desumano", "dignidade"] },
  { num: "IV", text: "É livre a manifestação do pensamento, sendo vedado o anonimato.", categoria: "liberdade", icon: "💬", keywords: ["pensamento", "manifestação", "anonimato"] },
  { num: "V", text: "É assegurado o direito de resposta, proporcional ao agravo, além da indenização por dano material, moral ou à imagem.", categoria: "liberdade", icon: "🔔", keywords: ["resposta", "indenização", "imagem"] },
  { num: "VI", text: "É inviolável a liberdade de consciência e de crença, sendo assegurado o livre exercício dos cultos religiosos e garantida, na forma da lei, a proteção aos locais de culto e a suas liturgias.", categoria: "liberdade", icon: "🕌", keywords: ["religião", "crença", "culto", "liberdade"] },
  { num: "VII", text: "É assegurada, nos termos da lei, a prestação de assistência religiosa nas entidades civis e militares de internação coletiva.", categoria: "liberdade", icon: "🙏", keywords: ["assistência religiosa", "entidades", "internação"] },
  { num: "VIII", text: "Ninguém será privado de direitos por motivo de crença religiosa ou de convicção filosófica ou política, salvo se as invocar para eximir-se de obrigação legal a todos imposta e recusar-se a cumprir prestação alternativa, fixada em lei.", categoria: "liberdade", icon: "✝️", keywords: ["crença", "convicção", "obrigação legal"] },
  { num: "IX", text: "É livre a expressão da atividade intelectual, artística, científica e de comunicação, independentemente de censura ou licença.", categoria: "liberdade", icon: "🎨", keywords: ["expressão", "arte", "ciência", "censura"] },
  { num: "X", text: "São invioláveis a intimidade, a vida privada, a honra e a imagem das pessoas, assegurado o direito a indenização pelo dano material ou moral decorrente de sua violação.", categoria: "seguranca", icon: "🔒", keywords: ["intimidade", "privacidade", "honra", "imagem"] },
  { num: "XI", text: "A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.", categoria: "seguranca", icon: "🏡", keywords: ["domicílio", "casa", "inviolabilidade", "mandado"] },
  { num: "XII", text: "É inviolável o sigilo da correspondência e das comunicações telegráficas, de dados e das comunicações telefônicas, salvo, no último caso, por ordem judicial, nas hipóteses e na forma que a lei estabelecer para fins de investigação criminal ou instrução processual penal.", categoria: "seguranca", icon: "📧", keywords: ["sigilo", "correspondência", "comunicações", "telefone"] },
  { num: "XIII", text: "É livre o exercício de qualquer trabalho, ofício ou profissão, atendidas as qualificações profissionais que a lei estabelecer.", categoria: "liberdade", icon: "💼", keywords: ["trabalho", "profissão", "ofício"] },
  { num: "XIV", text: "É assegurado a todos o acesso à informação e resguardado o sigilo da fonte, quando necessário ao exercício profissional.", categoria: "liberdade", icon: "📰", keywords: ["informação", "sigilo da fonte", "jornalismo"] },
  { num: "XV", text: "É livre a locomoção no território nacional em tempo de paz, podendo qualquer pessoa, nos termos da lei, nele entrar, permanecer ou dele sair com seus bens.", categoria: "liberdade", icon: "🗺️", keywords: ["locomoção", "território", "liberdade de ir e vir"] },
  { num: "XVI", text: "Todos podem reunir-se pacificamente, sem armas, em locais abertos ao público, independentemente de autorização, desde que não frustrem outra reunião anteriormente convocada para o mesmo local, sendo apenas exigido prévio aviso à autoridade competente.", categoria: "liberdade", icon: "👥", keywords: ["reunião", "manifestação", "pacífico"] },
  { num: "XVII", text: "É plena a liberdade de associação para fins lícitos, vedada a de caráter paramilitar.", categoria: "liberdade", icon: "🤝", keywords: ["associação", "paramilitar", "lícito"] },
  { num: "XVIII", text: "A criação de associações e, na forma da lei, a de cooperativas independem de autorização, sendo vedada a interferência estatal em seu funcionamento.", categoria: "liberdade", icon: "🏢", keywords: ["associações", "cooperativas", "Estado"] },
  { num: "XIX", text: "As associações só poderão ser compulsoriamente dissolvidas ou ter suas atividades suspensas por decisão judicial, exigindo-se, no primeiro caso, o trânsito em julgado.", categoria: "liberdade", icon: "⚖️", keywords: ["dissolução", "associação", "judicial"] },
  { num: "XX", text: "Ninguém poderá ser compelido a associar-se ou a permanecer associado.", categoria: "liberdade", icon: "🔓", keywords: ["associação", "livre", "compelir"] },
  { num: "XXI", text: "As entidades associativas, quando expressamente autorizadas, têm legitimidade para representar seus filiados judicial ou extrajudicialmente.", categoria: "liberdade", icon: "🏛️", keywords: ["representação", "filiados", "entidades"] },
  { num: "XXII", text: "É garantido o direito de propriedade.", categoria: "propriedade", icon: "🏠", keywords: ["propriedade", "garantia", "direito"] },
  { num: "XXIII", text: "A propriedade atenderá a sua função social.", categoria: "propriedade", icon: "🌱", keywords: ["função social", "propriedade"] },
  { num: "XXIV", text: "A lei estabelecerá o procedimento para desapropriação por necessidade ou utilidade pública, ou por interesse social, mediante justa e prévia indenização em dinheiro, ressalvados os casos previstos nesta Constituição.", categoria: "propriedade", icon: "📃", keywords: ["desapropriação", "indenização", "interesse social"] },
  { num: "XXV", text: "No caso de iminente perigo público, a autoridade competente poderá usar de propriedade particular, assegurada ao proprietário indenização ulterior, se houver dano.", categoria: "propriedade", icon: "🚨", keywords: ["perigo público", "uso", "indenização"] },
  { num: "XXVI", text: "A pequena propriedade rural, assim definida em lei, desde que trabalhada pela família, não será objeto de penhora para pagamento de débitos decorrentes de sua atividade produtiva, dispondo a lei sobre os meios de financiar o seu desenvolvimento.", categoria: "propriedade", icon: "🚜", keywords: ["pequena propriedade", "rural", "família", "penhora"] },
  { num: "XXVII", text: "Aos autores pertence o direito exclusivo de utilização, publicação ou reprodução de suas obras, transmissível aos herdeiros pelo tempo que a lei fixar.", categoria: "propriedade", icon: "✍️", keywords: ["direito autoral", "obras", "herdeiros"] },
  { num: "XXVIII", text: "São assegurados, nos termos da lei: a) a proteção às participações individuais em obras coletivas e à reprodução da imagem e voz humanas, inclusive nas atividades desportivas; b) o direito de fiscalização do aproveitamento econômico das obras que criarem ou de que participarem aos criadores, aos intérpretes e às respectivas representações sindicais e associativas.", categoria: "propriedade", icon: "🎬", keywords: ["imagem", "voz", "obras coletivas", "sindicato"] },
  { num: "XXIX", text: "A lei assegurará aos autores de inventos industriais privilégio temporário para sua utilização, bem como proteção às criações industriais, à propriedade das marcas, aos nomes de empresas e a outros signos distintivos, tendo em vista o interesse social e o desenvolvimento tecnológico e econômico do País.", categoria: "propriedade", icon: "💡", keywords: ["patente", "marcas", "invenção", "tecnologia"] },
  { num: "XXX", text: "É garantido o direito de herança.", categoria: "propriedade", icon: "🏦", keywords: ["herança", "sucessão", "garantia"] },
  { num: "XXXI", text: "A sucessão de bens de estrangeiros situados no País será regulada pela lei brasileira em benefício do cônjuge ou dos filhos brasileiros, sempre que não lhes seja mais favorável a lei pessoal do 'de cujus'.", categoria: "propriedade", icon: "🌐", keywords: ["estrangeiro", "sucessão", "filhos", "cônjuge"] },
  { num: "XXXII", text: "O Estado promoverá, na forma da lei, a defesa do consumidor.", categoria: "propriedade", icon: "🛒", keywords: ["consumidor", "defesa", "CDC"] },
  { num: "XXXIII", text: "Todos têm direito a receber dos órgãos públicos informações de seu interesse particular, ou de interesse coletivo ou geral, que serão prestadas no prazo da lei, sob pena de responsabilidade, ressalvadas aquelas cujo sigilo seja imprescindível à segurança da sociedade e do Estado.", categoria: "seguranca", icon: "📂", keywords: ["informação", "transparência", "órgãos públicos"] },
  { num: "XXXIV", text: "São a todos assegurados, independentemente do pagamento de taxas: a) o direito de petição aos Poderes Públicos em defesa de direitos ou contra ilegalidade ou abuso de poder; b) a obtenção de certidões em repartições públicas, para defesa de direitos e esclarecimento de situações de interesse pessoal.", categoria: "seguranca", icon: "📝", keywords: ["petição", "certidão", "gratuito"] },
  { num: "XXXV", text: "A lei não excluirá da apreciação do Poder Judiciário lesão ou ameaça a direito.", categoria: "seguranca", icon: "🏛️", keywords: ["acesso à justiça", "judiciário", "inafastabilidade"] },
  { num: "XXXVI", text: "A lei não prejudicará o direito adquirido, o ato jurídico perfeito e a coisa julgada.", categoria: "seguranca", icon: "🔐", keywords: ["direito adquirido", "ato jurídico perfeito", "coisa julgada"] },
  { num: "XXXVII", text: "Não haverá juízo ou tribunal de exceção.", categoria: "seguranca", icon: "⚖️", keywords: ["tribunal de exceção", "juízo", "garantia"] },
  { num: "XXXVIII", text: "É reconhecida a instituição do júri, com a organização que lhe der a lei, assegurados: a) a plenitude de defesa; b) o sigilo das votações; c) a soberania dos veredictos; d) a competência para o julgamento dos crimes dolosos contra a vida.", categoria: "seguranca", icon: "👨‍⚖️", keywords: ["júri", "veredicto", "defesa", "crime doloso"] },
  { num: "XXXIX", text: "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal.", categoria: "penal", icon: "📖", keywords: ["legalidade", "crime", "pena", "anterioridade"] },
  { num: "XL", text: "A lei penal não retroagirá, salvo para beneficiar o réu.", categoria: "penal", icon: "⏪", keywords: ["retroatividade", "réu", "lei penal"] },
  { num: "XLI", text: "A lei punirá qualquer discriminação atentatória dos direitos e liberdades fundamentais.", categoria: "igualdade", icon: "✊", keywords: ["discriminação", "direitos fundamentais", "punição"] },
  { num: "XLII", text: "A prática do racismo constitui crime inafiançável e imprescritível, sujeito à pena de reclusão, nos termos da lei.", categoria: "penal", icon: "🚫", keywords: ["racismo", "inafiançável", "imprescritível"] },
  { num: "XLIII", text: "A lei considerará crimes inafiançáveis e insuscetíveis de graça ou anistia a prática da tortura, o tráfico ilícito de entorpecentes e drogas afins, o terrorismo e os definidos como crimes hediondos, por eles respondendo os mandantes, os executores e os que, podendo evitá-los, se omitirem.", categoria: "penal", icon: "⛓️", keywords: ["crimes hediondos", "tortura", "tráfico", "terrorismo"] },
  { num: "XLIV", text: "Constitui crime inafiançável e imprescritível a ação de grupos armados, civis ou militares, contra a ordem constitucional e o Estado Democrático.", categoria: "penal", icon: "🏴", keywords: ["grupos armados", "Estado Democrático", "golpe"] },
  { num: "XLV", text: "Nenhuma pena passará da pessoa do condenado, podendo a obrigação de reparar o dano e a decretação do perdimento de bens ser, nos termos da lei, estendidas aos sucessores e contra eles executadas, até o limite do valor do patrimônio transferido.", categoria: "penal", icon: "👤", keywords: ["pena pessoal", "condenado", "sucessores"] },
  { num: "XLVI", text: "A lei regulará a individualização da pena e adotará, entre outras, as seguintes: a) privação ou restrição da liberdade; b) perda de bens; c) multa; d) prestação social alternativa; e) suspensão ou interdição de direitos.", categoria: "penal", icon: "📊", keywords: ["individualização da pena", "multa", "liberdade"] },
  { num: "XLVII", text: "Não haverá penas: a) de morte, salvo em caso de guerra declarada; b) de caráter perpétuo; c) de trabalhos forçados; d) de banimento; e) cruéis.", categoria: "penal", icon: "⛔", keywords: ["pena de morte", "perpétua", "trabalhos forçados", "banimento"] },
  { num: "XLVIII", text: "A pena será cumprida em estabelecimentos distintos, de acordo com a natureza do delito, a idade e o sexo do apenado.", categoria: "penal", icon: "🔑", keywords: ["estabelecimento penal", "pena", "apenado"] },
  { num: "XLIX", text: "É assegurado aos presos o respeito à integridade física e moral.", categoria: "penal", icon: "🛡️", keywords: ["preso", "integridade", "dignidade"] },
  { num: "L", text: "Às presidiárias serão asseguradas condições para que possam permanecer com seus filhos durante o período de amamentação.", categoria: "penal", icon: "👶", keywords: ["presidiária", "amamentação", "filho"] },
  { num: "LI", text: "Nenhum brasileiro será extraditado, salvo o naturalizado, em caso de crime comum, praticado antes da naturalização, ou de comprovado envolvimento em tráfico ilícito de entorpecentes e drogas afins, na forma da lei.", categoria: "penal", icon: "✈️", keywords: ["extradição", "naturalizado", "tráfico"] },
  { num: "LII", text: "Não será concedida extradição de estrangeiro por crime político ou de opinião.", categoria: "penal", icon: "🌍", keywords: ["extradição", "estrangeiro", "crime político"] },
  { num: "LIII", text: "Ninguém será processado nem sentenciado senão pela autoridade competente.", categoria: "processo", icon: "🧑‍⚖️", keywords: ["juiz natural", "competência", "autoridade"] },
  { num: "LIV", text: "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.", categoria: "processo", icon: "📋", keywords: ["devido processo legal", "liberdade", "bens"] },
  { num: "LV", text: "Aos litigantes, em processo judicial ou administrativo, e aos acusados em geral são assegurados o contraditório e ampla defesa, com os meios e recursos a ela inerentes.", categoria: "processo", icon: "⚖️", keywords: ["contraditório", "ampla defesa", "processo"] },
  { num: "LVI", text: "São inadmissíveis, no processo, as provas obtidas por meios ilícitos.", categoria: "processo", icon: "🚫", keywords: ["prova ilícita", "processo", "inadmissibilidade"] },
  { num: "LVII", text: "Ninguém será considerado culpado até o trânsito em julgado de sentença penal condenatória.", categoria: "processo", icon: "⚖️", keywords: ["presunção de inocência", "culpado", "sentença"] },
  { num: "LVIII", text: "O civilmente identificado não será submetido a identificação criminal, salvo nas hipóteses previstas em lei.", categoria: "processo", icon: "🪪", keywords: ["identificação criminal", "civil", "lei"] },
  { num: "LIX", text: "Será admitida ação privada nos crimes de ação pública, se esta não for intentada no prazo legal.", categoria: "processo", icon: "⏱️", keywords: ["ação privada", "ação pública", "prazo"] },
  { num: "LX", text: "A lei só poderá restringir a publicidade dos atos processuais quando a defesa da intimidade ou o interesse social o exigirem.", categoria: "processo", icon: "🔒", keywords: ["publicidade", "processo", "intimidade"] },
  { num: "LXI", text: "Ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente, salvo nos casos de transgressão militar ou crime propriamente militar, definidos em lei.", categoria: "processo", icon: "🚔", keywords: ["flagrante", "prisão", "mandado judicial"] },
  { num: "LXII", text: "A prisão de qualquer pessoa e o local onde se encontre serão comunicados imediatamente ao juiz competente e à família do preso ou à pessoa por ele indicada.", categoria: "processo", icon: "📞", keywords: ["comunicação da prisão", "juiz", "família"] },
  { num: "LXIII", text: "O preso será informado de seus direitos, entre os quais o de permanecer calado, sendo-lhe assegurada a assistência da família e de advogado.", categoria: "processo", icon: "🔇", keywords: ["direito ao silêncio", "advogado", "preso"] },
  { num: "LXIV", text: "O preso tem direito à identificação dos responsáveis por sua prisão ou por seu interrogatório policial.", categoria: "processo", icon: "🪪", keywords: ["identificação", "preso", "policial"] },
  { num: "LXV", text: "A prisão ilegal será imediatamente relaxada pela autoridade judiciária.", categoria: "processo", icon: "🔓", keywords: ["prisão ilegal", "relaxamento", "judiciário"] },
  { num: "LXVI", text: "Ninguém será levado à prisão ou nela mantido, quando a lei admitir a liberdade provisória, com ou sem fiança.", categoria: "processo", icon: "🗝️", keywords: ["liberdade provisória", "fiança", "prisão"] },
  { num: "LXVII", text: "Não haverá prisão civil por dívida, salvo a do responsável pelo inadimplemento voluntário e inescusável de obrigação alimentícia e a do depositário infiel.", categoria: "processo", icon: "💳", keywords: ["prisão civil", "dívida", "alimentos"] },
  { num: "LXVIII", text: "Conceder-se-á habeas corpus sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção, por ilegalidade ou abuso de poder.", categoria: "processo", icon: "🦅", keywords: ["habeas corpus", "liberdade", "coação"] },
  { num: "LXIX", text: "Conceder-se-á mandado de segurança para proteger direito líquido e certo, não amparado por habeas corpus ou habeas data, quando o responsável pela ilegalidade ou abuso de poder for autoridade pública ou agente de pessoa jurídica no exercício de atribuições do Poder Público.", categoria: "processo", icon: "🔏", keywords: ["mandado de segurança", "direito líquido e certo", "autoridade"] },
  { num: "LXX", text: "O mandado de segurança coletivo pode ser impetrado por: a) partido político com representação no Congresso Nacional; b) organização sindical, entidade de classe ou associação legalmente constituída e em funcionamento há pelo menos um ano, em defesa dos interesses de seus membros ou associados.", categoria: "processo", icon: "👥", keywords: ["mandado de segurança coletivo", "partido", "sindicato"] },
  { num: "LXXI", text: "Conceder-se-á mandado de injunção sempre que a falta de norma regulamentadora torne inviável o exercício dos direitos e liberdades constitucionais e das prerrogativas inerentes à nacionalidade, à soberania e à cidadania.", categoria: "processo", icon: "📌", keywords: ["mandado de injunção", "norma", "direitos"] },
  { num: "LXXII", text: "Conceder-se-á habeas data: a) para assegurar o conhecimento de informações relativas à pessoa do impetrante, constantes de registros ou bancos de dados de entidades governamentais ou de caráter público; b) para a retificação de dados, quando não se prefira fazê-lo por processo sigiloso, judicial ou administrativo.", categoria: "processo", icon: "💾", keywords: ["habeas data", "dados pessoais", "banco de dados"] },
  { num: "LXXIII", text: "Qualquer cidadão é parte legítima para propor ação popular que vise a anular ato lesivo ao patrimônio público ou de entidade de que o Estado participe, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural, ficando o autor, salvo comprovada má-fé, isento de custas judiciais e do ônus da sucumbência.", categoria: "processo", icon: "🌿", keywords: ["ação popular", "patrimônio público", "cidadão"] },
  { num: "LXXIV", text: "O Estado prestará assistência jurídica integral e gratuita aos que comprovarem insuficiência de recursos.", categoria: "processo", icon: "⚖️", keywords: ["assistência jurídica gratuita", "hipossuficiente", "Defensoria"] },
  { num: "LXXV", text: "O Estado indenizará o condenado por erro judiciário, assim como o que ficar preso além do tempo fixado na sentença.", categoria: "processo", icon: "💰", keywords: ["erro judiciário", "indenização", "preso"] },
  { num: "LXXVI", text: "São gratuitos para os reconhecidamente pobres, na forma da lei: a) o registro civil de nascimento; b) a certidão de óbito.", categoria: "processo", icon: "📄", keywords: ["gratuidade", "pobre", "registro civil"] },
  { num: "LXXVII", text: "São gratuitas as ações de habeas corpus e habeas data, e, na forma da lei, os atos necessários ao exercício da cidadania.", categoria: "processo", icon: "🆓", keywords: ["gratuidade", "habeas corpus", "cidadania"] },
  { num: "LXXVIII", text: "A todos, no âmbito judicial e administrativo, são assegurados a razoável duração do processo e os meios que garantam a celeridade de sua tramitação.", categoria: "processo", icon: "⏳", keywords: ["duração razoável", "celeridade", "processo"] },
];

const stats = [
  { label: "Incisos", value: "78", icon: "📜", color: "from-violet-500 to-purple-600" },
  { label: "Parágrafos", value: "2", icon: "§", color: "from-blue-500 to-cyan-600" },
  { label: "Categorias", value: "6", icon: "🗂️", color: "from-emerald-500 to-teal-600" },
  { label: "Ano", value: "1988", icon: "🏛️", color: "from-amber-500 to-orange-600" },
];

function useCountUp(target: number, duration: number = 1200) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}

function StatCard({ stat }: { stat: typeof stats[0] }) {
  const num = parseInt(stat.value);
  const count = useCountUp(isNaN(num) ? 0 : num, 1000);
  return (
    <div className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-white shadow-xl flex flex-col items-center gap-2 hover:scale-105 transition-transform duration-300`}>
      <span className="text-4xl">{stat.icon}</span>
      <span className="text-5xl font-black">{isNaN(num) ? stat.value : count}</span>
      <span className="text-white/80 font-semibold text-sm uppercase tracking-widest">{stat.label}</span>
    </div>
  );
}

function IncisoCard({ inciso, delay }: { inciso: typeof incisos[0]; delay?: number }) {
  const [expanded, setExpanded] = useState(false);
  const cat = categories.find((c) => c.id === inciso.categoria);
  return (
    <div
      className={`relative rounded-2xl border-2 ${cat?.border} ${cat?.bg} shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group overflow-hidden`}
      style={{ animationDelay: `${delay || 0}ms` }}
      onClick={() => setExpanded(!expanded)}
    >
      {/* Gradient bar */}
      <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${cat?.color}`} />
      <div className="p-5">
        <div className="flex items-start gap-3">
          <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br ${cat?.color} rounded-xl flex items-center justify-center shadow-md text-xl`}>
            {inciso.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold text-white ${cat?.badge}`}>
                Inciso {inciso.num}
              </span>
              <span className={`text-xs font-medium ${cat?.text} opacity-70`}>{cat?.label}</span>
            </div>
            <p className={`text-gray-700 text-sm leading-relaxed ${!expanded ? "line-clamp-2" : ""}`}>
              {inciso.text}
            </p>
            {!expanded && inciso.text.length > 120 && (
              <button className={`text-xs font-semibold ${cat?.text} mt-1 hover:underline`}>
                Ver mais ↓
              </button>
            )}
          </div>
        </div>
        {expanded && (
          <div className="mt-4 pt-3 border-t border-gray-200">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Palavras-chave</p>
            <div className="flex flex-wrap gap-1.5">
              {inciso.keywords.map((kw) => (
                <span key={kw} className={`px-2 py-0.5 rounded-full text-xs font-medium ${cat?.bg} ${cat?.text} border ${cat?.border}`}>
                  {kw}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = incisos.filter((inc) => {
    const matchCat = activeCategory === "all" || inc.categoria === activeCategory;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      inc.text.toLowerCase().includes(q) ||
      inc.num.toLowerCase().includes(q) ||
      inc.keywords.some((k) => k.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter',sans-serif]">
      {/* ===== HERO ===== */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#1a0533] via-[#2d0a5a] to-[#0a1a6e] text-white">
        {/* Animated blobs */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-10 right-10 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />

        {/* Floating ornaments */}
        <div className="absolute top-8 right-20 text-white/10 text-9xl font-black select-none pointer-events-none">§</div>
        <div className="absolute bottom-10 left-10 text-white/5 text-8xl font-black select-none pointer-events-none">⚖</div>

        <div className="relative max-w-6xl mx-auto px-4 py-20 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8 text-sm font-medium">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Constituição Federal de 1988 · Título II · Capítulo I
          </div>

          <h1 className="font-['Playfair_Display',serif] text-6xl md:text-8xl font-black mb-4 leading-tight">
            <span className="bg-gradient-to-r from-yellow-300 via-orange-300 to-pink-300 bg-clip-text text-transparent">
              Art. 5º
            </span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-light text-white/80 mb-2 font-['Merriweather',serif] italic">
            Dos Direitos e Deveres Individuais e Coletivos
          </h2>
          <p className="text-white/60 text-sm uppercase tracking-widest mb-10">
            Constituição da República Federativa do Brasil
          </p>

          {/* Caput box */}
          <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-left mb-12 shadow-2xl">
            <div className="flex items-start gap-4">
              <span className="text-4xl mt-1">📜</span>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-yellow-300 mb-2">Caput do Artigo</p>
                <p className="text-white/90 text-base leading-relaxed font-['Merriweather',serif]">
                  <em>
                    "Todos são iguais perante a lei, sem distinção de qualquer natureza, garantindo-se aos brasileiros e
                    aos estrangeiros residentes no País a inviolabilidade do direito à vida, à liberdade, à igualdade, à
                    segurança e à propriedade, nos termos seguintes:"
                  </em>
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((s) => (
              <StatCard key={s.label} stat={s} />
            ))}
          </div>
        </div>

        {/* Wave divider */}
        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path d="M0,60 C360,0 1080,60 1440,0 L1440,60 Z" fill="#f9fafb" />
        </svg>
      </header>

      {/* ===== 5 DIREITOS FUNDAMENTAIS ===== */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-gray-800 mb-2">Os 5 Direitos Fundamentais Protegidos</h2>
          <p className="text-gray-500">Núcleo central do caput do Art. 5º</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: "Vida", icon: "❤️", color: "from-red-400 to-rose-600", desc: "Direito mais fundamental, base de todos os demais direitos." },
            { label: "Liberdade", icon: "🕊️", color: "from-blue-400 to-blue-600", desc: "Liberdade de pensamento, crença, expressão e locomoção." },
            { label: "Igualdade", icon: "⚖️", color: "from-violet-400 to-purple-600", desc: "Igualdade perante a lei, sem distinção de qualquer natureza." },
            { label: "Segurança", icon: "🛡️", color: "from-emerald-400 to-teal-600", desc: "Garantia de proteção jurídica e pessoal ao cidadão." },
            { label: "Propriedade", icon: "🏠", color: "from-amber-400 to-orange-600", desc: "Direito à propriedade privada com função social." },
          ].map((d) => (
            <div
              key={d.label}
              className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-default"
            >
              <div className={`bg-gradient-to-br ${d.color} p-6 text-white h-full flex flex-col items-center text-center gap-3`}>
                <div className="text-5xl mb-1">{d.icon}</div>
                <h3 className="font-black text-xl">{d.label}</h3>
                <p className="text-white/75 text-xs leading-relaxed hidden md:block">{d.desc}</p>
              </div>
              {/* shine effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </section>

      {/* ===== TIMELINE DE INCISOS POR CATEGORIA ===== */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 py-14">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-white mb-2">Categorias de Direitos</h2>
            <p className="text-gray-400">Os 78 incisos organizados em 6 grandes grupos temáticos</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className={`bg-gradient-to-br ${cat.color} rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer`}
                onClick={() => { setActiveCategory(cat.id); document.getElementById("explorer")?.scrollIntoView({ behavior: "smooth" }); }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{cat.icon}</span>
                  <h3 className="text-xl font-black">{cat.label}</h3>
                </div>
                <p className="text-white/70 text-sm">{cat.incisos.length} incisos</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {cat.incisos.slice(0, 5).map((n) => (
                    <span key={n} className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-medium">{n}</span>
                  ))}
                  {cat.incisos.length > 5 && (
                    <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-medium">+{cat.incisos.length - 5}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== REMÉDIOS CONSTITUCIONAIS ===== */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-gray-800 mb-2">⚕️ Remédios Constitucionais</h2>
          <p className="text-gray-500">Instrumentos de proteção dos direitos fundamentais previstos no Art. 5º</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              name: "Habeas Corpus",
              inciso: "LXVIII",
              icon: "🦅",
              color: "from-blue-500 to-indigo-600",
              desc: "Garante a liberdade de locomoção. Concedido quando alguém sofre ou está ameaçado de sofrer violência ou coação ilegal em sua liberdade.",
              origem: "Latim: 'que tenhas o corpo'",
            },
            {
              name: "Mandado de Segurança",
              inciso: "LXIX / LXX",
              icon: "🔏",
              color: "from-violet-500 to-purple-600",
              desc: "Protege direito líquido e certo não amparado por habeas corpus ou habeas data contra ato ilegal de autoridade pública.",
              origem: "Individual ou Coletivo",
            },
            {
              name: "Mandado de Injunção",
              inciso: "LXXI",
              icon: "📌",
              color: "from-rose-500 to-red-600",
              desc: "Supre a falta de norma regulamentadora que torne inviável o exercício de direitos constitucionais.",
              origem: "Omissão legislativa",
            },
            {
              name: "Habeas Data",
              inciso: "LXXII",
              icon: "💾",
              color: "from-emerald-500 to-teal-600",
              desc: "Assegura o conhecimento ou a retificação de informações pessoais constantes de bancos de dados de entidades governamentais.",
              origem: "Latim: 'que entregues os dados'",
            },
            {
              name: "Ação Popular",
              inciso: "LXXIII",
              icon: "🌿",
              color: "from-amber-500 to-orange-600",
              desc: "Qualquer cidadão pode propor ação para anular ato lesivo ao patrimônio público, moralidade administrativa, meio ambiente e patrimônio histórico.",
              origem: "Exercício direto da cidadania",
            },
            {
              name: "Assistência Jurídica",
              inciso: "LXXIV",
              icon: "⚖️",
              color: "from-cyan-500 to-blue-600",
              desc: "O Estado prestará assistência jurídica integral e gratuita aos que comprovarem insuficiência de recursos.",
              origem: "Defensoria Pública",
            },
          ].map((r) => (
            <div
              key={r.name}
              className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-400 hover:-translate-y-1"
            >
              <div className={`bg-gradient-to-br ${r.color} p-6 text-white`}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{r.icon}</span>
                  <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full">Inc. {r.inciso}</span>
                </div>
                <h3 className="text-xl font-black mb-1">{r.name}</h3>
                <p className="text-white/60 text-xs mb-3">{r.origem}</p>
                <p className="text-white/85 text-sm leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CRIMES INAFIANÇÁVEIS ===== */}
      <section className="bg-gradient-to-br from-red-900 to-rose-900 py-14">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-white mb-2">⛓️ Crimes Inafiançáveis e Imprescritíveis</h2>
            <p className="text-red-300">Infrações que não admitem fiança nem se extinguem pelo tempo</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { crime: "Racismo", inciso: "XLII", icon: "🚫", desc: "Crime inafiançável e imprescritível, sujeito à pena de reclusão." },
              { crime: "Tortura", inciso: "XLIII", icon: "⛓️", desc: "Inafiançável e insuscetível de graça ou anistia." },
              { crime: "Tráfico de Drogas", inciso: "XLIII", icon: "💊", desc: "Inafiançável e insuscetível de graça ou anistia." },
              { crime: "Terrorismo", inciso: "XLIII", icon: "💣", desc: "Inafiançável e insuscetível de graça ou anistia." },
              { crime: "Crimes Hediondos", inciso: "XLIII", icon: "☠️", desc: "Sem graça, anistia ou indulto. Regime fechado." },
              { crime: "Ação contra o Estado", inciso: "XLIV", icon: "🏴", desc: "Grupos armados contra a ordem constitucional. Imprescritível." },
            ].map((c) => (
              <div key={c.crime} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 text-white hover:bg-white/15 transition-colors duration-300">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{c.icon}</span>
                  <div>
                    <h3 className="font-bold text-base">{c.crime}</h3>
                    <span className="text-xs text-red-300">Inciso {c.inciso}</span>
                  </div>
                </div>
                <p className="text-white/70 text-xs leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PENAS VEDADAS ===== */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-gray-800 mb-2">⛔ Penas Vedadas pela Constituição</h2>
          <p className="text-gray-500">Inciso XLVII — O que a Constituição proíbe absolutamente</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { pena: "Morte", obs: "Salvo guerra declarada", icon: "💀", color: "bg-red-100 border-red-300 text-red-700" },
            { pena: "Perpétua", obs: "Máximo: 40 anos", icon: "🔗", color: "bg-orange-100 border-orange-300 text-orange-700" },
            { pena: "Trabalhos Forçados", obs: "Proibição absoluta", icon: "⛏️", color: "bg-yellow-100 border-yellow-300 text-yellow-700" },
            { pena: "Banimento", obs: "Expulsão do país", icon: "✈️", color: "bg-purple-100 border-purple-300 text-purple-700" },
            { pena: "Cruéis", obs: "Tratamento degradante", icon: "🩸", color: "bg-pink-100 border-pink-300 text-pink-700" },
          ].map((p) => (
            <div key={p.pena} className={`border-2 rounded-2xl p-5 text-center ${p.color} hover:scale-105 transition-transform duration-300 shadow-md`}>
              <div className="text-4xl mb-3">{p.icon}</div>
              <div className="font-black text-base mb-1">{p.pena}</div>
              <div className="text-xs opacity-70">{p.obs}</div>
              <div className="mt-2 text-xs font-bold uppercase tracking-wider opacity-50">VEDADA</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== EXPLORADOR DE INCISOS ===== */}
      <section id="explorer" className="bg-gray-100 py-14">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-gray-800 mb-2">🔍 Explorador de Incisos</h2>
            <p className="text-gray-500">Todos os 78 incisos do Art. 5º — filtre e pesquise</p>
          </div>

          {/* Search + Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔍</span>
              <input
                ref={searchRef}
                type="text"
                placeholder="Buscar por palavra-chave, inciso ou tema..."
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-violet-400 outline-none text-gray-700 bg-white shadow-sm text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600" onClick={() => setSearch("")}>✕</button>
              )}
            </div>
            <div className="flex gap-2 flex-wrap justify-center md:justify-start">
              <button
                onClick={() => setActiveCategory("all")}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${activeCategory === "all" ? "bg-gray-800 text-white shadow-md" : "bg-white text-gray-600 border border-gray-200 hover:border-gray-400"}`}
              >
                Todos ({incisos.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${activeCategory === cat.id ? `${cat.badge} text-white shadow-md` : `bg-white ${cat.text} border ${cat.border} hover:shadow-sm`}`}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <div className="mb-4 text-sm text-gray-500">
            Exibindo <strong className="text-gray-800">{filtered.length}</strong> inciso{filtered.length !== 1 ? "s" : ""}
            {activeCategory !== "all" && ` em "${categories.find(c => c.id === activeCategory)?.label}"`}
            {search && ` para "${search}"`}
          </div>

          {/* Grid of incisos */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-lg font-medium">Nenhum inciso encontrado</p>
              <p className="text-sm">Tente outro termo ou remova os filtros</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((inc, i) => (
                <IncisoCard key={inc.num} inciso={inc} delay={i * 30} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== LINHA DO TEMPO / CURIOSIDADES ===== */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-gray-800 mb-2">💡 Curiosidades e Contexto Histórico</h2>
          <p className="text-gray-500">O que você precisa saber sobre o maior artigo da CF/88</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: "📅", title: "Promulgada em 1988", color: "border-l-violet-500", desc: "A Constituição Federal foi promulgada em 5 de outubro de 1988, após o período da Ditadura Militar (1964-1985). O Art. 5º foi um marco na redemocratização do Brasil." },
            { icon: "🌐", title: "Inspiração Internacional", color: "border-l-blue-500", desc: "O Art. 5º tem forte inspiração na Declaração Universal dos Direitos Humanos de 1948 e nas constituições democráticas europeias, especialmente a alemã e a portuguesa." },
            { icon: "📏", title: "O Maior Artigo", color: "border-l-emerald-500", desc: "Com 78 incisos e 2 parágrafos, o Art. 5º é o maior artigo da Constituição Federal e um dos mais extensos do mundo em matéria de direitos fundamentais." },
            { icon: "🔒", title: "Cláusula Pétrea", color: "border-l-amber-500", desc: "Os direitos e garantias individuais do Art. 5º são cláusulas pétreas (§ 4º do Art. 60), ou seja, não podem ser abolidos nem mesmo por Emenda Constitucional." },
            { icon: "🌍", title: "Aplicabilidade Imediata", color: "border-l-rose-500", desc: "O § 1º do Art. 5º determina que as normas definidoras de direitos e garantias fundamentais têm aplicação imediata, dispensando lei regulamentadora." },
            { icon: "📋", title: "Rol Não Taxativo", color: "border-l-indigo-500", desc: "O § 2º do Art. 5º estabelece que os direitos ali previstos não excluem outros decorrentes do regime e dos princípios adotados pela Constituição, nem dos tratados internacionais de que o Brasil seja parte." },
          ].map((c) => (
            <div key={c.title} className={`bg-white rounded-2xl p-6 shadow-md border-l-4 ${c.color} hover:shadow-lg transition-shadow duration-300`}>
              <div className="flex items-start gap-4">
                <span className="text-3xl">{c.icon}</span>
                <div>
                  <h3 className="font-black text-gray-800 text-lg mb-2">{c.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{c.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== PARÁGRAFOS DO ART. 5 ===== */}
      <section className="bg-gradient-to-br from-indigo-900 via-blue-900 to-violet-900 py-14">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-white mb-2">§ Parágrafos do Art. 5º</h2>
            <p className="text-blue-300">Disposições complementares ao artigo</p>
          </div>
          <div className="space-y-6">
            {[
              { num: "§ 1º", text: "As normas definidoras dos direitos e garantias fundamentais têm aplicação imediata.", destaque: "Aplicabilidade Imediata", icon: "⚡", color: "from-yellow-400 to-orange-500" },
              { num: "§ 2º", text: "Os direitos e garantias expressos nesta Constituição não excluem outros decorrentes do regime e dos princípios por ela adotados, ou dos tratados internacionais em que a República Federativa do Brasil seja parte.", destaque: "Rol Aberto", icon: "🌐", color: "from-cyan-400 to-blue-500" },
              { num: "§ 3º", text: "Os tratados e convenções internacionais sobre direitos humanos que forem aprovados, em cada Casa do Congresso Nacional, em dois turnos, por três quintos dos votos dos respectivos membros, serão equivalentes às emendas constitucionais. (Acrescentado pela EC nº 45/2004)", destaque: "Status Constitucional", icon: "🏛️", color: "from-violet-400 to-purple-500" },
              { num: "§ 4º", text: "O Brasil se submete à jurisdição de Tribunal Penal Internacional a cuja criação tenha manifestado adesão. (Acrescentado pela EC nº 45/2004)", destaque: "TPI", icon: "⚖️", color: "from-rose-400 to-red-500" },
            ].map((p) => (
              <div key={p.num} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-white hover:bg-white/15 transition-colors duration-300">
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${p.color} rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow-lg`}>
                    {p.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-lg font-black">{p.num}</span>
                      <span className={`bg-gradient-to-r ${p.color} text-white text-xs px-3 py-1 rounded-full font-bold`}>{p.destaque}</span>
                    </div>
                    <p className="text-white/80 text-sm leading-relaxed font-['Merriweather',serif] italic">"{p.text}"</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="text-3xl font-black text-white mb-2">Art. 5º — CF/88</div>
          <p className="text-sm mb-4">Dos Direitos e Deveres Individuais e Coletivos</p>
          <p className="text-xs text-gray-600">
            Fonte: Presidência da República · Planalto.gov.br ·{" "}
            <a href="https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
              Texto Integral da CF/88
            </a>
          </p>
          <div className="mt-6 flex justify-center gap-4 text-2xl">
            <span title="Vida">❤️</span>
            <span title="Liberdade">🕊️</span>
            <span title="Igualdade">⚖️</span>
            <span title="Segurança">🛡️</span>
            <span title="Propriedade">🏠</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
