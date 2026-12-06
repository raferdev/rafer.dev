import { legal } from '@/config/content/shared'
import { paths } from '@/config/i18n'

type PolicySection = {
  id: string
  title: string
  paragraphs: string[]
  list?: string[]
  after?: string[]
}

type Policy = {
  lang: 'en' | 'pt-BR'
  label: string
  title: string
  description: string
  updated: string
  path: string
  intro: string[]
  sections: PolicySection[]
  controller: { title: string; email: string }
  choices: string
  alternate: { label: string; href: string; lang: 'en' | 'pt-BR' }
}

const { company, cnpj, owner } = legal
const email = 'contact@rafer.dev'

const en: Policy = {
  lang: 'en',
  label: 'privacy',
  title: 'Privacy policy',
  description:
    'What data rafer.dev collects, why, and what you can do about it.',
  updated: 'Last updated: December 6, 2026',
  path: paths.en.privacy,
  intro: [
    'This policy explains what data rafer.dev collects, why, and what you can do about it.',
    `The site is run by ${company} (CNPJ ${cnpj}), the company of ${owner}, which acts as the controller of this data under Brazil’s General Data Protection Law (LGPD, Law 13.709/2018).`,
  ],
  sections: [
    {
      id: 'collected',
      title: 'What is collected',
      paragraphs: [
        'Google Analytics 4 runs by default to show how the site is used. You can turn it off at any time, and it stays off when your browser sends a Global Privacy Control or Do Not Track signal.',
        'While it is on, it records:',
      ],
      list: [
        'pages and sections viewed;',
        'links clicked, such as a project or a contact channel;',
        'approximate location (country and city, derived from your IP address);',
        'device type, operating system and browser;',
        'the language version you read and whether the site is shown in light or dark mode;',
        'the site that referred you.',
      ],
      after: [
        'Your answer to the analytics notice is kept in your browser’s local storage, under the key “rafer.consent”, so the notice isn’t shown again. If you pick a language or a light or dark theme, those choices are kept the same way, under “rafer.lang” and “rafer.theme”. None of them ever leaves your device.',
      ],
    },
    {
      id: 'purpose',
      title: 'Why, and on what legal basis',
      paragraphs: [
        'To understand which content is useful and to improve the site. The legal basis is legitimate interest (LGPD, article 7, IX): the data is limited to how the site is used, it is never used to identify you, and you can opt out at any time.',
        'The data is not used for advertising, is not sold, and is not shared for marketing. Google’s advertising features are turned off.',
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies',
      paragraphs: [
        '“_ga” and “_ga_<ID>” are set by Google Analytics to tell visits apart. They are never set if you opt out or your browser sends a privacy signal, and opting out deletes them. Otherwise they last up to 2 years, or until you clear them.',
      ],
    },
    {
      id: 'comments',
      title: 'Blog comments and GitHub sign-in',
      paragraphs: [
        'Blog comments are optional and use your GitHub account. When you sign in, GitHub asks you to authorize the “rafer.dev” app, which can only comment on this site’s own repository. Your comment is published on GitHub, on the pull request that published the post, under your account and under GitHub’s privacy policy. You can edit or delete it there at any time.',
        'While you are signed in, an encrypted, HttpOnly cookie named “rd_session” keeps your GitHub username, name, avatar and the access token GitHub issued. It lasts at most 8 hours and is deleted when you sign out. A short-lived “rd_oauth” cookie (10 minutes) protects the sign-in itself. Nothing about you is stored on this site’s server: it has no database, and its logs never include your username.',
        'The legal basis is your consent (LGPD, article 7, I), given when you choose to sign in. You can revoke it at any time in your GitHub settings, under Applications.',
      ],
    },
    {
      id: 'spotify',
      title: 'Spotify player',
      paragraphs: [
        'The “listening” note next to the site’s name opens a Spotify player. Nothing from Spotify loads until you click it. Once you do, the player comes straight from Spotify, which may set its own cookies and receives your IP address, under Spotify’s privacy policy. This site doesn’t receive anything back from it.',
      ],
    },
    {
      id: 'processors',
      title: 'Who processes the data',
      paragraphs: [
        'Google LLC provides Google Analytics and may process the data on servers outside Brazil, including in the United States, under its own data protection terms.',
        'Analytics data is kept no longer than Google Analytics’ retention period, which is 14 months at most.',
        'The web server that delivers this site is configured not to keep access logs. As on any website, your IP address is used to deliver the pages, but this site doesn’t store it.',
      ],
    },
    {
      id: 'links',
      title: 'Links to other sites',
      paragraphs: [
        'Links to GitHub, LinkedIn, YouTube, Instagram, chess.com and other services take you to sites with their own privacy policies.',
      ],
    },
    {
      id: 'rights',
      title: 'Your rights',
      paragraphs: [
        'Under the LGPD you can ask whether data about you is processed, and to access, correct or delete it. You can also object to this processing at any time.',
        'To opt out, use “Privacy choices” below or at the bottom of any page and choose “No thanks”. Analytics stops right away and its cookies are deleted.',
        `For any other request, email ${email}. You can also file a complaint with Brazil’s data protection authority (ANPD).`,
      ],
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      paragraphs: [
        'If this policy changes, the date at the top of this page is updated.',
      ],
    },
  ],
  controller: { title: 'Controller', email },
  choices: 'Privacy choices',
  alternate: {
    label: 'Leia em português',
    href: paths.pt.privacy,
    lang: 'pt-BR',
  },
}

const pt: Policy = {
  lang: 'pt-BR',
  label: 'privacidade',
  title: 'Política de privacidade',
  description:
    'Quais dados o rafer.dev coleta, por quê, e o que você pode fazer a respeito.',
  updated: 'Última atualização: 6 de dezembro de 2026',
  path: paths.pt.privacy,
  intro: [
    'Esta política explica quais dados o rafer.dev coleta, por quê, e o que você pode fazer a respeito.',
    `O site é mantido pela ${company} (CNPJ ${cnpj}), empresa de ${owner}, que atua como controladora desses dados nos termos da Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018).`,
  ],
  sections: [
    {
      id: 'collected',
      title: 'O que é coletado',
      paragraphs: [
        'O Google Analytics 4 funciona por padrão para mostrar como o site é usado. Você pode desativá-lo a qualquer momento, e ele fica desligado quando o seu navegador envia um sinal de Global Privacy Control ou Do Not Track.',
        'Enquanto está ativo, ele registra:',
      ],
      list: [
        'páginas e seções visualizadas;',
        'links clicados, como um projeto ou um canal de contato;',
        'localização aproximada (país e cidade, a partir do seu endereço IP);',
        'tipo de dispositivo, sistema operacional e navegador;',
        'a versão de idioma que você lê e se o site aparece no modo claro ou escuro;',
        'o site que trouxe você até aqui.',
      ],
      after: [
        'Sua resposta ao aviso de análise de uso fica guardada no armazenamento local do seu navegador, na chave “rafer.consent”, para que o aviso não apareça de novo. Se você escolher um idioma ou um tema claro ou escuro, essas escolhas ficam guardadas do mesmo jeito, nas chaves “rafer.lang” e “rafer.theme”. Nenhuma delas sai do seu dispositivo.',
      ],
    },
    {
      id: 'purpose',
      title: 'Finalidade e base legal',
      paragraphs: [
        'Entender quais conteúdos são úteis e melhorar o site. A base legal é o legítimo interesse (LGPD, art. 7º, IX): os dados se limitam a como o site é usado, nunca servem para identificar você, e você pode desativar a qualquer momento.',
        'Os dados não são usados para publicidade, não são vendidos e não são compartilhados para marketing. Os recursos de publicidade do Google estão desativados.',
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies',
      paragraphs: [
        '“_ga” e “_ga_<ID>” são criados pelo Google Analytics para diferenciar visitas. Nunca são criados se você desativar ou se o seu navegador enviar um sinal de privacidade, e desativar os apaga. Fora isso, duram até 2 anos, ou até você apagá-los.',
      ],
    },
    {
      id: 'comments',
      title: 'Comentários do blog e login com GitHub',
      paragraphs: [
        'Os comentários do blog são opcionais e usam a sua conta do GitHub. Ao entrar, o GitHub pede que você autorize o app “rafer.dev”, que só consegue comentar no repositório deste próprio site. Seu comentário é publicado no GitHub, na pull request que publicou o post, com a sua conta e sob a política de privacidade do GitHub. Você pode editá-lo ou apagá-lo lá a qualquer momento.',
        'Enquanto você está conectado, um cookie criptografado e HttpOnly chamado “rd_session” guarda seu usuário, nome e avatar do GitHub e o token de acesso emitido pelo GitHub. Ele dura no máximo 8 horas e é apagado quando você sai. Um cookie temporário “rd_oauth” (10 minutos) protege o próprio login. Nada sobre você fica guardado no servidor deste site: ele não tem banco de dados, e os logs nunca incluem o seu usuário.',
        'A base legal é o seu consentimento (LGPD, artigo 7º, I), dado quando você escolhe entrar. Você pode revogá-lo a qualquer momento nas configurações do GitHub, em Applications.',
      ],
    },
    {
      id: 'spotify',
      title: 'Player do Spotify',
      paragraphs: [
        'A nota “ouvindo”, ao lado do nome do site, abre um player do Spotify. Nada do Spotify é carregado até você clicar nela. Depois do clique, o player vem direto do Spotify, que pode criar cookies próprios e recebe o seu endereço IP, sob a política de privacidade do Spotify. Este site não recebe nada de volta dele.',
      ],
    },
    {
      id: 'processors',
      title: 'Quem trata os dados',
      paragraphs: [
        'O Google LLC fornece o Google Analytics e pode tratar os dados em servidores fora do Brasil, inclusive nos Estados Unidos, conforme os próprios termos de proteção de dados.',
        'Os dados de análise são mantidos por no máximo o período de retenção do Google Analytics, que é de até 14 meses.',
        'O servidor que entrega este site é configurado para não guardar logs de acesso. Como em qualquer site, seu endereço IP é usado para entregar as páginas, mas este site não o armazena.',
      ],
    },
    {
      id: 'links',
      title: 'Links para outros sites',
      paragraphs: [
        'Os links para GitHub, LinkedIn, YouTube, Instagram, chess.com e outros serviços levam a sites com políticas de privacidade próprias.',
      ],
    },
    {
      id: 'rights',
      title: 'Seus direitos',
      paragraphs: [
        'Pela LGPD, você pode confirmar se dados seus são tratados, e pedir acesso, correção ou exclusão. Também pode se opor a esse tratamento a qualquer momento.',
        'Para desativar, use “Preferências de privacidade” abaixo ou no rodapé de qualquer página e escolha “Não, obrigado”. A análise de uso para na hora e os cookies dela são apagados.',
        `Para qualquer outro pedido, escreva para ${email}. Você também pode registrar uma reclamação na Autoridade Nacional de Proteção de Dados (ANPD).`,
      ],
    },
    {
      id: 'changes',
      title: 'Alterações nesta política',
      paragraphs: [
        'Se esta política mudar, a data no topo desta página é atualizada.',
      ],
    },
  ],
  controller: { title: 'Controladora', email },
  choices: 'Preferências de privacidade',
  alternate: { label: 'Read in English', href: paths.en.privacy, lang: 'en' },
}

const privacy = { en, pt }

export { privacy }
export type { Policy, PolicySection }
