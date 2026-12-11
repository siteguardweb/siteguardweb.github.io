/* Languages: Portuguese (original text in the HTML), English and Spanish.
   Choice order: ?lang= in the address, then the visitor's saved choice, then a Brazilian time zone (pt),
   then the browser/phone language, then a Spanish-speaking time zone (es), and English for everyone else.
   No location service is called: everything is read from the visitor's own browser.
   Runs before mocks.js and tour.js, because the tour splits the narration into letters when it starts. */
(() => {
  'use strict';
  const LANGS = ['pt', 'en', 'es'];
  const KEY = 'sg-lang';

  /* PT text (as written in the HTML/JS, spaces collapsed) -> [EN, ES] */
  const D = {
    /* page and header */
    'SiteGuard Web — Criação de sites profissionais': ['SiteGuard Web — Professional website design', 'SiteGuard Web — Creación de sitios web profesionales'],
    'Veja exemplos interativos de sites que a SiteGuard Web cria: lojas, vídeos, delivery, agendamento e muito mais. Preço justo e entrega em até 1 semana.': ['See interactive examples of the websites SiteGuard Web builds: online stores, videos, delivery, booking and much more. Fair prices and delivery in up to 1 week.', 'Mira ejemplos interactivos de los sitios que crea SiteGuard Web: tiendas, videos, delivery, reservas y mucho más. Precio justo y entrega en hasta 1 semana.'],
    'Veja exemplos interativos de sites: lojas, vídeos, delivery, agendamento e muito mais. Preço justo e entrega em até 1 semana.': ['See interactive website examples: online stores, videos, delivery, booking and much more. Fair prices and delivery in up to 1 week.', 'Mira ejemplos interactivos de sitios: tiendas, videos, delivery, reservas y mucho más. Precio justo y entrega en hasta 1 semana.'],
    'SiteGuard Web: voltar ao início do tour': ['SiteGuard Web: back to the start of the tour', 'SiteGuard Web: volver al inicio del tour'],
    'Exemplos': ['Examples', 'Ejemplos'],
    'Quero um site': ['I want a website', 'Quiero un sitio'],
    'Idioma': ['Language', 'Idioma'],
    'Narração do tour': ['Tour narration', 'Narración del tour'],
    'Demonstração interativa': ['Interactive demo', 'Demostración interactiva'],
    'Navegação do tour': ['Tour navigation', 'Navegación del tour'],
    'Anterior': ['Previous', 'Anterior'],
    'Escolha um exemplo': ['Choose an example', 'Elige un ejemplo'],
    'Fechar': ['Close', 'Cerrar'],
    'Voltar para a página anterior do site': ['Back to the previous page of the site', 'Volver a la página anterior del sitio'],
    'Voltar': ['Back', 'Atrás'],
    'Avançar': ['Forward', 'Adelante'],
    'Recarregar a página': ['Reload the page', 'Recargar la página'],
    'Recarregar': ['Reload', 'Recargar'],

    /* tour controls and scene names */
    'Começar o tour': ['Start the tour', 'Empezar el tour'],
    'Ver o tour de novo': ['Watch the tour again', 'Ver el tour de nuevo'],
    'Próximo: ': ['Next: ', 'Siguiente: '],
    'Ir para ': ['Go to ', 'Ir a '],
    'Início': ['Home', 'Inicio'],
    'Loja virtual': ['Online store', 'Tienda online'],
    'Vídeos': ['Videos', 'Videos'],
    'Arquivos': ['Files', 'Archivos'],
    'Delivery': ['Delivery', 'Delivery'],
    'Agendamento': ['Booking', 'Reservas'],
    'Portfólio': ['Portfolio', 'Portafolio'],
    'Casamento': ['Wedding', 'Boda'],
    'Link na bio': ['Link in bio', 'Link en la bio'],
    'Sistemas': ['Systems', 'Sistemas'],
    'Identidade visual': ['Brand identity', 'Identidad visual'],
    'Uma surpresa': ['A surprise', 'Una sorpresa'],
    'Site do gato': ['Cat website', 'Sitio del gato'],
    'Segurança': ['Security', 'Seguridad'],
    'Manutenção': ['Maintenance', 'Mantenimiento'],
    'Sua vez': ['Your turn', 'Tu turno'],

    /* intro */
    'Tour interativo': ['Interactive tour', 'Tour interactivo'],
    'Que tipo de site': ['What kind of website', '¿Qué tipo de sitio'],
    'você precisa?': ['do you need?', 'necesitas?'],
    'Deixa eu te mostrar.': ['Let me show you.', 'Déjame mostrarte.'],
    'Cada exemplo a seguir é um site clicável. Mexa à vontade: use as setas do teclado, deslize para o lado ou toque em “Começar o tour”.': ['Each example below is a website you can click through. Explore freely: use the arrow keys, swipe sideways or tap “Start the tour”.', 'Cada ejemplo a continuación es un sitio en el que puedes hacer clic. Explora a tu gusto: usa las flechas del teclado, desliza hacia un lado o toca “Empezar el tour”.'],
    'Pronto em até 1 semana': ['Ready in up to 1 week', 'Listo en hasta 1 semana'],
    'Segurança feita por humano': ['Security done by a human', 'Seguridad hecha por una persona'],
    'Não gostou? Dinheiro de volta': ['Not happy? Money back', '¿No te gustó? Te devolvemos el dinero'],
    'Marcas, produtos e preços dos sites de exemplo são fictícios. Prazo e garantia seguem as condições do contrato.': ['Brands, products and prices on the example sites are fictional. Timeline and guarantee follow the contract terms.', 'Las marcas, productos y precios de los sitios de ejemplo son ficticios. El plazo y la garantía siguen las condiciones del contrato.'],

    /* loja */
    'Um site para loja?': ['A website for your store?', '¿Un sitio para tu tienda?'],
    'Veja só...': ['Check this out...', 'Mira esto...'],
    'Vitrine caprichada, carrinho, cupom de desconto e pagamento por Pix ou cartão. Sua loja aberta 24 horas por dia, inclusive no domingo.': ['A polished storefront, cart, discount coupons and card or instant payments. Your store open 24 hours a day, even on Sundays.', 'Vitrina cuidada, carrito, cupones de descuento y pago con tarjeta o al instante. Tu tienda abierta las 24 horas, incluso los domingos.'],
    'Carrinho': ['Cart', 'Carrito'],
    'Pix e cartão': ['Card & instant pay', 'Tarjeta y pago al instante'],
    'Cupons': ['Coupons', 'Cupones'],
    'Cálculo de frete': ['Shipping calculator', 'Cálculo de envío'],
    'Experimente: abra um café, navegue pelo menu e finalize a compra': ['Try it: open a coffee, browse the menu and check out', 'Pruébalo: abre un café, navega por el menú y finaliza la compra'],

    /* vídeos */
    'Plataforma de vídeos': ['Video platform', 'Plataforma de videos'],
    'Ou prefere um site de vídeos?': ['Or would you rather have a video site?', '¿O prefieres un sitio de videos?'],
    'Podemos também!': ['We can do that too!', '¡También podemos!'],
    'Player próprio, categorias e “continuar assistindo”. Ideal para cursos, igrejas, criadores de conteúdo e produtoras.': ['Your own player, categories and “continue watching”. Ideal for courses, churches, content creators and production companies.', 'Reproductor propio, categorías y “seguir viendo”. Ideal para cursos, iglesias, creadores de contenido y productoras.'],
    'Player próprio': ['Custom player', 'Reproductor propio'],
    'Área de membros': ['Members area', 'Área de miembros'],
    'Categorias': ['Categories', 'Categorías'],
    'Progresso salvo': ['Saved progress', 'Progreso guardado'],
    'Experimente: dê o play e navegue por Séries, Filmes e Cursos': ['Try it: press play and browse the series, movies and courses', 'Pruébalo: dale play y navega por series, películas y cursos'],

    /* arquivos */
    'Envio de arquivos': ['File sharing', 'Envío de archivos'],
    'Um site para anexar arquivos...': ['A website for uploading files...', 'Un sitio para subir archivos...'],
    'hm... suspeito.': ['hmm... suspicious.', 'mmm... sospechoso.'],
    'Mas bom, o seu site é seu.': ['But hey, your site, your rules.', 'Pero bueno, tu sitio es tuyo.'],
    'Arraste, solte e compartilhe com link protegido por senha. O que tem nos arquivos? Não perguntamos. Só garantimos que fique seguro.': ['Drag, drop and share with a password-protected link. What’s in the files? We don’t ask. We just make sure it stays safe.', 'Arrastra, suelta y comparte con un enlace protegido con contraseña. ¿Qué hay en los archivos? No preguntamos. Solo garantizamos que esté seguro.'],
    'Arrastar e soltar': ['Drag and drop', 'Arrastrar y soltar'],
    'Link com senha': ['Password link', 'Enlace con contraseña'],
    'Validade do link': ['Link expiry', 'Enlace con caducidad'],
    'Criptografia': ['Encryption', 'Cifrado'],
    'Experimente: envie um arquivo e explore Lixeira e Compartilhados': ['Try it: upload a file and explore the trash and shared folders', 'Pruébalo: sube un archivo y explora la papelera y los compartidos'],

    /* delivery */
    'Cardápio e delivery': ['Menu & delivery', 'Menú y delivery'],
    'Bateu a fome?': ['Feeling hungry?', '¿Te dio hambre?'],
    'Cardápio online com pedido no WhatsApp.': ['Online menu with orders via WhatsApp.', 'Menú online con pedidos por WhatsApp.'],
    'O cliente escolhe, monta o pedido e envia prontinho pra você. Sem taxa de aplicativo comendo o seu lucro.': ['Customers pick, build their order and send it to you ready to go. No delivery-app fees eating into your profit.', 'El cliente elige, arma su pedido y te lo envía listo. Sin comisiones de apps comiéndose tu ganancia.'],
    'Cardápio digital': ['Digital menu', 'Menú digital'],
    'Pedido no WhatsApp': ['WhatsApp orders', 'Pedidos por WhatsApp'],
    'Sem taxa por pedido': ['No per-order fees', 'Sin comisión por pedido'],
    'Experimente: personalize uma pizza, envie e acompanhe a entrega': ['Try it: customize a pizza, send the order and track the delivery', 'Pruébalo: personaliza una pizza, envía el pedido y sigue la entrega'],

    /* agendamento */
    'Agendamento online': ['Online booking', 'Reservas online'],
    'Barbearia, salão ou clínica?': ['Barbershop, salon or clinic?', '¿Barbería, salón o clínica?'],
    'Seus clientes agendam sozinhos.': ['Your clients book on their own.', 'Tus clientes reservan solos.'],
    'Serviço, profissional, dia e horário em poucos toques, 24 horas por dia. Chega de agenda de papel e de “tem horário hoje?” às 23h.': ['Service, professional, day and time in a few taps, 24 hours a day. No more paper planners or “any openings today?” at 11 p.m.', 'Servicio, profesional, día y hora en pocos toques, las 24 horas. Adiós a la agenda de papel y al “¿tienes hora hoy?” a las 11 de la noche.'],
    'Agenda 24h': ['24/7 booking', 'Agenda 24 h'],
    'Horários em tempo real': ['Real-time availability', 'Horarios en tiempo real'],
    'Confirmação na hora': ['Instant confirmation', 'Confirmación al instante'],
    'Lembretes': ['Reminders', 'Recordatorios'],
    'Experimente: marque um horário e veja em “Meus horários”': ['Try it: book a time slot and find it in your bookings', 'Pruébalo: reserva un horario y míralo en tus citas'],

    /* portfólio */
    'É artista, fotógrafo ou arquiteto?': ['Artist, photographer or architect?', '¿Eres artista, fotógrafo o arquitecto?'],
    'Seu trabalho merece uma vitrine.': ['Your work deserves a showcase.', 'Tu trabajo merece una vitrina.'],
    'Galeria elegante, filtros por categoria e fotos em tela cheia. Pra deixar o cliente com vontade de te contratar.': ['An elegant gallery, category filters and full-screen photos. So clients can’t wait to hire you.', 'Galería elegante, filtros por categoría y fotos a pantalla completa. Para que el cliente quiera contratarte.'],
    'Galeria': ['Gallery', 'Galería'],
    'Filtros': ['Filters', 'Filtros'],
    'Tela cheia': ['Full screen', 'Pantalla completa'],
    'Contato direto': ['Direct contact', 'Contacto directo'],
    'Experimente: abra uma foto ou monte um orçamento em Contato': ['Try it: open a photo or put together a quote on the contact page', 'Pruébalo: abre una foto o arma un presupuesto en Contacto'],

    /* casamento */
    'Eventos e casamentos': ['Events & weddings', 'Eventos y bodas'],
    'Vai casar?': ['Getting married?', '¿Te casas?'],
    'Parabéns! Até o site a gente faz.': ['Congrats! We’ll even build the website.', '¡Felicidades! Hasta el sitio lo hacemos.'],
    'Contagem regressiva, confirmação de presença, lista de presentes e o endereço da festa. Os padrinhos agradecem.': ['Countdown, RSVP, gift registry and the party address. The wedding party will thank you.', 'Cuenta regresiva, confirmación de asistencia, lista de regalos y la dirección de la fiesta. Los padrinos lo agradecen.'],
    'Contagem regressiva': ['Countdown', 'Cuenta regresiva'],
    'Confirmação de presença': ['RSVP', 'Confirmación de asistencia'],
    'Lista de presentes': ['Gift registry', 'Lista de regalos'],
    'Mapa': ['Map', 'Mapa'],
    'Experimente: confirme presença ou escolha um presente': ['Try it: RSVP or pick a gift', 'Pruébalo: confirma asistencia o elige un regalo'],

    /* link na bio */
    'Só quer um link na bio caprichado?': ['Just want a great link in bio?', '¿Solo quieres un link en la bio bien hecho?'],
    'Fácil. E com a sua cara.': ['Easy. And it looks like you.', 'Fácil. Y con tu estilo.'],
    'Todos os seus links num lugar só, perfeito para Instagram e TikTok. E sim: todo site que eu faço funciona lindo no celular.': ['All your links in one place, perfect for Instagram and TikTok. And yes: every site I build looks great on mobile.', 'Todos tus enlaces en un solo lugar, perfecto para Instagram y TikTok. Y sí: todo sitio que hago se ve genial en el celular.'],
    '100% responsivo': ['100% responsive', '100% adaptable'],
    'Experimente: toque nos botões, cada um abre uma página': ['Try it: tap the buttons, each one opens a page', 'Pruébalo: toca los botones, cada uno abre una página'],

    /* sistemas */
    'Sistemas e painéis': ['Systems & dashboards', 'Sistemas y paneles'],
    'Precisa de algo mais parrudo?': ['Need something more powerful?', '¿Necesitas algo más robusto?'],
    'Painel, relatórios e área do cliente.': ['Dashboard, reports and client area.', 'Panel, informes y área de clientes.'],
    'Vendas, estoque, clientes e indicadores num lugar só, com login seguro e níveis de acesso. Sob medida para o seu negócio.': ['Sales, inventory, customers and KPIs in one place, with secure login and access levels. Tailored to your business.', 'Ventas, inventario, clientes e indicadores en un solo lugar, con inicio de sesión seguro y niveles de acceso. A la medida de tu negocio.'],
    'Dashboard': ['Dashboard', 'Dashboard'],
    'Relatórios': ['Reports', 'Informes'],
    'Login seguro': ['Secure login', 'Login seguro'],
    'Área do cliente': ['Client area', 'Área de clientes'],
    'Experimente: use o menu lateral e ligue o modo escuro em Ajustes': ['Try it: use the side menu and turn on dark mode in the settings', 'Pruébalo: usa el menú lateral y activa el modo oscuro en los ajustes'],

    /* identidade */
    'Ainda não tem logo?': ['No logo yet?', '¿Todavía no tienes logo?'],
    'Faço isso também.': ['I do that too.', 'También lo hago.'],
    'Logo, paleta de cores, banners e criativos para anúncios, tudo combinando com o seu site. Sua marca com cara de marca grande.': ['Logo, color palette, banners and ad creatives, all matching your website. Your brand looking like a big brand.', 'Logo, paleta de colores, banners y creatividades para anuncios, todo combinando con tu sitio. Tu marca con cara de marca grande.'],
    'Logo': ['Logo', 'Logo'],
    'Paleta de cores': ['Color palette', 'Paleta de colores'],
    'Banners': ['Banners', 'Banners'],
    'Criativos para anúncios': ['Ad creatives', 'Creatividades para anuncios'],
    'Experimente: troque a paleta e veja tudo mudar junto': ['Try it: switch the palette and watch everything change together', 'Pruébalo: cambia la paleta y mira cómo cambia todo junto'],

    /* gato */
    'Site pessoal': ['Personal website', 'Sitio personal'],
    'Um site só sobre o seu gato?': ['A website just about your cat?', '¿Un sitio solo sobre tu gato?'],
    'Sem julgamentos.': ['No judgment.', 'Sin juzgar.'],
    'O site é seu, as regras são suas. Se dá pra imaginar, dá pra construir: da loja virtual ao fã-clube do Bigode.': ['Your site, your rules. If you can imagine it, it can be built: from an online store to Bigode’s fan club.', 'El sitio es tuyo, las reglas son tuyas. Si se puede imaginar, se puede construir: desde una tienda online hasta el club de fans de Bigode.'],
    'Fã-clube': ['Fan club', 'Club de fans'],
    'Galeria de sonecas': ['Nap gallery', 'Galería de siestas'],
    'Contador de petiscos': ['Treat counter', 'Contador de premios'],
    'Miau': ['Meow', 'Miau'],
    'Experimente: dê um petisco e tire sua carteirinha do fã-clube': ['Try it: give a treat and get your fan club card', 'Pruébalo: dale un premio y saca tu carnet del club de fans'],

    /* segurança */
    'E tudo isso com camadas de segurança': ['And all of it with layers of security', 'Y todo esto con capas de seguridad'],
    'feitas por humano.': ['done by a human.', 'hechas por una persona.'],
    'A construção é rápida. A segurança não tem pressa: cada camada é configurada e revisada por uma pessoa de verdade.': ['Building is fast. Security takes its time: every layer is set up and reviewed by a real person.', 'La construcción es rápida. La seguridad no tiene prisa: cada capa la configura y revisa una persona de verdad.'],
    'HTTPS': ['HTTPS', 'HTTPS'],
    'Proteção contra ataques': ['Attack protection', 'Protección contra ataques'],
    'Anti-spam': ['Anti-spam', 'Anti-spam'],
    'Revisão manual': ['Manual review', 'Revisión manual'],
    'Acompanhe a verificação em tempo real': ['Watch the check run in real time', 'Sigue la verificación en tiempo real'],
    'Firewall': ['Firewall', 'Firewall'],
    'Revisão humana': ['Human review', 'Revisión humana'],

    /* manutenção */
    'Manutenção mensal': ['Monthly maintenance', 'Mantenimiento mensual'],
    'E depois que o site fica pronto?': ['And once the site is ready?', '¿Y cuando el sitio esté listo?'],
    'Eu continuo cuidando dele.': ['I keep taking care of it.', 'Yo sigo cuidándolo.'],
    'Backups, atualizações de segurança, correções e alterações quando você precisar. É opcional: o site é seu, com ou sem plano.': ['Backups, security updates, fixes and changes whenever you need them. It’s optional: the site is yours, with or without a plan.', 'Copias de seguridad, actualizaciones de seguridad, correcciones y cambios cuando los necesites. Es opcional: el sitio es tuyo, con o sin plan.'],
    'Backups': ['Backups', 'Copias de seguridad'],
    'Atualizações': ['Updates', 'Actualizaciones'],
    'Monitoramento': ['Monitoring', 'Monitoreo'],
    'Suporte no WhatsApp': ['WhatsApp support', 'Soporte por WhatsApp'],
    'Experimente: troque de plano ou peça uma alteração': ['Try it: switch plans or request a change', 'Pruébalo: cambia de plan o pide un cambio'],

    /* sua vez: form, call to action and the preview */
    'E aí, qual vai ser o seu?': ['So, which one will be yours?', 'Y bien, ¿cuál será el tuyo?'],
    'Crio sites por preços justos.': ['I build websites at fair prices.', 'Creo sitios a precios justos.'],
    'Nome do seu negócio': ['Your business name', 'Nombre de tu negocio'],
    'Ex.: Doces da Ana': ['E.g.: Anna’s Sweets', 'Ej.: Dulces de Ana'],
    'Tipo de site': ['Type of website', 'Tipo de sitio'],
    'Cor principal': ['Main color', 'Color principal'],
    'Solicitar meu site agora': ['Request my website now', 'Solicitar mi sitio ahora'],
    'O preço final depende da complexidade do seu site. Entrega em até 7 dias para projetos elegíveis; garantia de satisfação conforme as condições do contrato.': ['The final price depends on how complex your site is. Delivery in up to 7 days for eligible projects; satisfaction guarantee under the contract terms.', 'El precio final depende de la complejidad de tu sitio. Entrega en hasta 7 días para proyectos elegibles; garantía de satisfacción según las condiciones del contrato.'],
    'Seu Negócio': ['Your Business', 'Tu Negocio'],
    'Produtos': ['Products', 'Productos'],
    'Contato': ['Contact', 'Contacto'],
    'Fale conosco': ['Contact us', 'Contáctanos'],
    'Ver produtos': ['View products', 'Ver productos'],
    'Saiba mais': ['Learn more', 'Saber más'],
    'Prévia ilustrativa · o seu fica ainda melhor': ['Illustrative preview · yours will look even better', 'Vista previa ilustrativa · el tuyo quedará aún mejor'],
    'Os melhores produtos, entregues na sua porta.': ['The best products, delivered to your door.', 'Los mejores productos, entregados en tu puerta.'],
    'Entrega para todo o Brasil': ['Nationwide shipping', 'Envíos a todo el país'],
    'Compra segura': ['Secure checkout', 'Compra segura'],
    'Cardápio': ['Menu', 'Menú'],
    'Peça agora e receba quentinho em casa.': ['Order now and get it hot at home.', 'Pide ahora y recíbelo calentito en casa.'],
    'Ver cardápio': ['See the menu', 'Ver el menú'],
    'Pedido pelo WhatsApp': ['Orders via WhatsApp', 'Pedidos por WhatsApp'],
    'Entrega rápida': ['Fast delivery', 'Entrega rápida'],
    'Sem taxa de aplicativo': ['No app fees', 'Sin comisión de apps'],
    'Serviços': ['Services', 'Servicios'],
    'Agende seu horário em poucos cliques.': ['Book your appointment in a few clicks.', 'Agenda tu cita en pocos clics.'],
    'Agendar agora': ['Book now', 'Reservar ahora'],
    'Agenda 24 horas': ['24/7 booking', 'Agenda 24 horas'],
    'Lembretes automáticos': ['Automatic reminders', 'Recordatorios automáticos'],
    'Trabalhos': ['Work', 'Trabajos'],
    'Conheça meus trabalhos e vamos criar juntos.': ['See my work and let’s create together.', 'Conoce mis trabajos y creemos juntos.'],
    'Ver trabalhos': ['See my work', 'Ver trabajos'],
    'Galeria completa': ['Full gallery', 'Galería completa'],
    'Orçamento rápido': ['Quick quote', 'Presupuesto rápido'],
    'Vídeos e cursos': ['Videos & courses', 'Videos y cursos'],
    'Aulas': ['Lessons', 'Clases'],
    'Assista quando e onde quiser.': ['Watch whenever and wherever you want.', 'Mira cuando y donde quieras.'],
    'Começar a assistir': ['Start watching', 'Empezar a ver'],
    'Acesso no celular': ['Watch on mobile', 'Acceso desde el celular'],
    'Outra ideia': ['Something else', 'Otra idea'],
    'Sobre': ['About', 'Nosotros'],
    'Do jeitinho que você imaginou.': ['Exactly the way you imagined it.', 'Tal como lo imaginaste.'],
    'Feito sob medida': ['Custom-made', 'Hecho a medida'],
    'Segurança inclusa': ['Security included', 'Seguridad incluida'],
    'Roxo': ['Purple', 'Morado'],
    'Azul': ['Blue', 'Azul'],
    'Verde': ['Green', 'Verde'],
    'Laranja': ['Orange', 'Naranja'],
    'Rosa': ['Pink', 'Rosa'],
    'Grafite': ['Graphite', 'Grafito'],
    /* what the visitor's WhatsApp message says ({m} = type of site, {who} = business name) */
    'loja virtual': ['online store', 'tienda online'],
    'delivery': ['food delivery', 'delivery'],
    'agendamento online': ['online booking', 'reservas online'],
    'portfólio': ['portfolio', 'portafolio'],
    'vídeos e cursos': ['videos and courses', 'videos y cursos'],
    'o meu negócio': ['my business', 'mi negocio'],
    'Olá! Fiz o tour da SiteGuard Web e quero um site de {m} para {who}. Pode me passar um orçamento?': ['Hi! I took the SiteGuard Web tour and I’d like a website for {who} (type: {m}). Could you send me a quote?', '¡Hola! Hice el tour de SiteGuard Web y quiero un sitio para {who} (tipo: {m}). ¿Me pasas un presupuesto?'],
    'Olá! Fiz o tour da SiteGuard Web e tenho uma ideia de site para {who}. Pode me passar um orçamento?': ['Hi! I took the SiteGuard Web tour and I have a website idea for {who}. Could you send me a quote?', '¡Hola! Hice el tour de SiteGuard Web y tengo una idea de sitio para {who}. ¿Me pasas un presupuesto?'],
    'seunegocio': ['yourbusiness', 'tunegocio'],
    '.com.br': ['.com', '.com'],
    'seunegocio.com.br': ['yourbusiness.com', 'tunegocio.com'],
    'seusite.com.br': ['yoursite.com', 'tusitio.com'],

    /* sua vez: inner pages of the preview (pages3.js) */
    'Nossos produtos': ['Our products', 'Nuestros productos'],
    'Escolha, pague com Pix ou cartão e receba em casa.': ['Choose, pay by card or instant payment and get it at home.', 'Elige, paga con tarjeta o al instante y recíbelo en casa.'],
    'Adicionar': ['Add', 'Agregar'],
    'No site de verdade, isso vai direto para o carrinho': ['On the real site, this goes straight to the cart', 'En el sitio real, esto va directo al carrito'],
    'Kit presente': ['Gift set', 'Kit de regalo'],
    'Embalagem especial inclusa': ['Special packaging included', 'Empaque especial incluido'],
    'Mais vendido': ['Best seller', 'Más vendido'],
    'O favorito dos clientes': ['Customers’ favorite', 'El favorito de los clientes'],
    'Lançamento': ['New arrival', 'Novedad'],
    'Acabou de chegar': ['Just arrived', 'Recién llegado'],
    'Edição limitada': ['Limited edition', 'Edición limitada'],
    'Poucas unidades': ['Only a few left', 'Pocas unidades'],
    'Peça em poucos toques e acompanhe a entrega.': ['Order in a few taps and track the delivery.', 'Pide en pocos toques y sigue la entrega.'],
    'Pedir': ['Order', 'Pedir'],
    'No site de verdade, isso entra no pedido': ['On the real site, this goes into the order', 'En el sitio real, esto entra al pedido'],
    'Combo da casa': ['House combo', 'Combo de la casa'],
    'Prato, bebida e sobremesa': ['Main, drink and dessert', 'Plato, bebida y postre'],
    'Prato do dia': ['Dish of the day', 'Plato del día'],
    'Feito na hora': ['Made to order', 'Hecho al momento'],
    'Porção para dividir': ['Sharing platter', 'Porción para compartir'],
    'Serve 2 a 3 pessoas': ['Serves 2 to 3', 'Para 2 a 3 personas'],
    'Sobremesa': ['Dessert', 'Postre'],
    'Para fechar com chave de ouro': ['To end on a high note', 'Para cerrar con broche de oro'],
    'Escolha o serviço e marque seu horário na hora.': ['Pick a service and book your time right away.', 'Elige el servicio y reserva tu horario al instante.'],
    'Agendar': ['Book', 'Reservar'],
    'No site de verdade, isso abre a agenda com os horários livres': ['On the real site, this opens the calendar with the open slots', 'En el sitio real, esto abre la agenda con los horarios libres'],
    'Atendimento completo': ['Full session', 'Atención completa'],
    '1 hora': ['1 hour', '1 hora'],
    'Sessão rápida': ['Quick session', 'Sesión rápida'],
    '30 minutos': ['30 minutes', '30 minutos'],
    'Primeira visita': ['First visit', 'Primera visita'],
    '45 minutos': ['45 minutes', '45 minutos'],
    'Pacote mensal': ['Monthly package', 'Paquete mensual'],
    '4 sessões': ['4 sessions', '4 sesiones'],
    'Uma seleção dos projetos mais recentes.': ['A selection of the latest projects.', 'Una selección de los proyectos más recientes.'],
    'Projeto Aurora': ['Project Aurora', 'Proyecto Aurora'],
    'Fotografia': ['Photography', 'Fotografía'],
    'Marca': ['Branding', 'Marca'],
    'Cartazes': ['Posters', 'Carteles'],
    'Site': ['Website', 'Sitio web'],
    'No site de verdade, abre o projeto “{x}” com todas as fotos': ['On the real site, this opens the “{x}” project with all the photos', 'En el sitio real, abre el proyecto “{x}” con todas las fotos'],
    'Assista no seu ritmo, no celular ou no computador.': ['Watch at your own pace, on your phone or computer.', 'Mira a tu ritmo, en el celular o en la computadora.'],
    'Boas-vindas': ['Welcome', 'Bienvenida'],
    'Primeiros passos': ['First steps', 'Primeros pasos'],
    'Na prática': ['Hands-on', 'En la práctica'],
    'Projeto final': ['Final project', 'Proyecto final'],
    '{n} aulas': ['{n} lessons', '{n} clases'],
    '· concluído': ['· completed', '· completado'],
    '· em andamento': ['· in progress', '· en curso'],
    'No site de verdade, abre o player na aula certa': ['On the real site, this opens the player at the right lesson', 'En el sitio real, abre el reproductor en la clase correcta'],
    'Rever': ['Rewatch', 'Volver a ver'],
    'Assistir': ['Watch', 'Ver'],
    'Do jeitinho que você imaginou, feito sob medida.': ['Exactly the way you imagined it, custom-made.', 'Tal como lo imaginaste, hecho a medida.'],
    'Cada detalhe pensado para o seu público.': ['Every detail designed for your audience.', 'Cada detalle pensado para tu público.'],
    'Atendimento próximo': ['Personal service', 'Atención cercana'],
    'Fale direto com quem faz, sem robô.': ['Talk directly to the person who builds it, no bots.', 'Habla directo con quien lo hace, sin robots.'],
    'Site protegido desde o primeiro dia.': ['Your site protected from day one.', 'Sitio protegido desde el primer día.'],
    'A <b>{nm}</b> nasceu de uma ideia simples: fazer bem feito e atender de perto. Aqui você encontra tudo sobre o nosso trabalho e fala com a gente em um clique.': ['<b>{nm}</b> was born from a simple idea: do things well and stay close to customers. Here you’ll find everything about our work and can reach us in one click.', '<b>{nm}</b> nació de una idea simple: hacer las cosas bien y atender de cerca. Aquí encuentras todo sobre nuestro trabajo y nos hablas con un clic.'],
    'Resposta em poucos minutos': ['Replies within minutes', 'Respuesta en pocos minutos'],
    'E-mail': ['Email', 'Correo'],
    'contato': ['contact', 'contacto'],
    'Horário': ['Hours', 'Horario'],
    'Seg a sex, 9h às 18h': ['Mon–Fri, 9 a.m. to 6 p.m.', 'Lun a vie, de 9 a 18 h'],
    'Página interna': ['Inner page', 'Página interna'],
    '(prévia)': ['(preview)', '(vista previa)'],
    'Fale com a gente': ['Get in touch', 'Habla con nosotros'],
    'A gente responde rapidinho, em horário comercial.': ['We reply quickly during business hours.', 'Respondemos rapidito, en horario comercial.'],
    'Seu nome': ['Your name', 'Tu nombre'],
    'Mensagem': ['Message', 'Mensaje'],
    'Oi! Gostaria de saber mais sobre…': ['Hi! I’d like to know more about…', '¡Hola! Me gustaría saber más sobre…'],
    'Enviar mensagem': ['Send message', 'Enviar mensaje'],
    'Mensagem enviada, {n}! No seu site, ela chega direto no seu WhatsApp ou e-mail.': ['Message sent, {n}! On your site, it goes straight to your WhatsApp or email.', '¡Mensaje enviado, {n}! En tu sitio, llega directo a tu WhatsApp o correo.'],
    'Prévia: nenhuma mensagem foi enviada de verdade': ['Preview: no message was actually sent', 'Vista previa: no se envió ningún mensaje de verdad'],

    /* intro: the code editor inside the laptop */
    'Projeto': ['Project', 'Proyecto'],
    'seu-site.html': ['your-site.html', 'tu-sitio.html'],
    'estilo.css': ['style.css', 'estilo.css'],
    'seguranca.js': ['security.js', 'seguridad.js'],
    '<!-- seu próximo site começa aqui -->': ['<!-- your next website starts here -->', '<!-- tu próximo sitio empieza aquí -->'],
    'tipo': ['type', 'tipo'],
    '"o que você imaginar"': ['"whatever you imagine"', '"lo que imagines"'],
    'prazo': ['deadline', 'plazo'],
    '"até 1 semana"': ['"up to 1 week"', '"hasta 1 semana"'],
    'preco': ['price', 'precio'],
    '"justo"': ['"fair"', '"justo"'],
    'seguranca': ['security', 'seguridad'],
    '"feita por humano"': ['"done by a human"', '"hecha por una persona"'],
    '// aperte “Começar o tour” →': ['// press “Start the tour” →', '// pulsa “Empezar el tour” →'],
    '0 erros': ['0 errors', '0 errores'],
    'HTTPS ativo': ['HTTPS on', 'HTTPS activo'],
    'pt-BR': ['en', 'es'],

    /* segurança: the live check */
    'Verificação de segurança': ['Security check', 'Verificación de seguridad'],
    'Monitorando': ['Monitoring', 'Monitoreando'],
    'Analisando…': ['Analyzing…', 'Analizando…'],
    'Certificado SSL (HTTPS)': ['SSL certificate (HTTPS)', 'Certificado SSL (HTTPS)'],
    'Conexão criptografada de ponta a ponta': ['End-to-end encrypted connection', 'Conexión cifrada de extremo a extremo'],
    'Proteção contra ataques comuns': ['Protection against common attacks', 'Protección contra ataques comunes'],
    'Injeção de SQL, XSS e força bruta': ['SQL injection, XSS and brute force', 'Inyección SQL, XSS y fuerza bruta'],
    'Formulários anti-spam': ['Anti-spam forms', 'Formularios anti-spam'],
    'Robôs barrados antes de chegar em você': ['Bots blocked before they reach you', 'Bots bloqueados antes de llegar a ti'],
    'Senhas protegidas': ['Protected passwords', 'Contraseñas protegidas'],
    'Guardadas com hash forte, nunca em texto puro': ['Stored with strong hashing, never in plain text', 'Guardadas con hash fuerte, nunca en texto plano'],
    'Configuração segura': ['Secure configuration', 'Configuración segura'],
    'Cabeçalhos de segurança e permissões revisados': ['Security headers and permissions reviewed', 'Cabeceras de seguridad y permisos revisados'],
    'Uma pessoa de verdade revisa cada camada': ['A real person reviews every layer', 'Una persona de verdad revisa cada capa'],
    'na fila': ['queued', 'en cola'],
    'verificando…': ['checking…', 'verificando…'],
    'Site protegido': ['Site protected', 'Sitio protegido']
  };

  const norm = s => String(s).replace(/\s+/g, ' ').trim();
  /* keys and values are matched without their outer spaces; t() puts the caller's spaces back */
  Object.keys(D).forEach(k => {
    const v = D[k].map(x => x.trim()), n = norm(k);
    delete D[k];
    D[n] = v;
  });
  const tz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return ''; } })();
  const BR_TZ = /^America\/(Sao_Paulo|Araguaina|Bahia|Belem|Boa_Vista|Campo_Grande|Cuiaba|Eirunepe|Fortaleza|Maceio|Manaus|Noronha|Porto_Velho|Recife|Rio_Branco|Santarem)$/;
  const ES_TZ = /^(Europe\/(Madrid)|Atlantic\/Canary|Africa\/Ceuta|America\/(Argentina\/.+|Buenos_Aires|Mexico_City|Cancun|Merida|Monterrey|Matamoros|Chihuahua|Ciudad_Juarez|Ojinaga|Mazatlan|Bahia_Banderas|Hermosillo|Tijuana|Bogota|Lima|Santiago|Punta_Arenas|Caracas|Montevideo|Asuncion|La_Paz|Guayaquil|Panama|Costa_Rica|Managua|Tegucigalpa|El_Salvador|Guatemala|Santo_Domingo|Havana|Puerto_Rico)|Pacific\/(Galapagos|Easter))$/;

  function pickLang() {
    let q = null, saved = null;
    try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
    if (q && LANGS.includes(q.toLowerCase())) {
      q = q.toLowerCase();
      try { localStorage.setItem(KEY, q); } catch (e) {}
      return q;
    }
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved && LANGS.includes(saved)) return saved;
    if (BR_TZ.test(tz)) return 'pt';
    const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    for (const l of list) {
      const b = String(l).slice(0, 2).toLowerCase();
      if (LANGS.includes(b)) return b;
    }
    if (ES_TZ.test(tz)) return 'es';
    return list[0] ? 'en' : 'pt';
  }

  const lang = pickLang();
  const col = lang === 'en' ? 0 : lang === 'es' ? 1 : -1;
  const t = s => {
    if (col < 0) return s;
    const str = String(s), e = D[norm(str)];
    return e ? str.match(/^\s*/)[0] + e[col] + str.match(/\s*$/)[0] : s;
  };
  const fmt = (s, vars) => t(s).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  document.documentElement.lang = { pt: 'pt-BR', en: 'en', es: 'es' }[lang];
  document.documentElement.dataset.lang = lang;

  /* the tour itself; the example mini-sites inside the device are handled further down */
  const ROOTS = ['header.top', '.narr-col', '.device .bar', '.view[data-view="intro"]', '.view[data-view="seguranca"]', '.view[data-view="sua-vez"]', '.floaters', 'nav.ctrl', '#menu'];
  const ATTRS = ['aria-label', 'title', 'placeholder'];

  function swapText(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(n => {
      const raw = n.nodeValue, key = norm(raw);
      if (!key || !D[key]) return;
      n.nodeValue = raw.match(/^\s*/)[0] + D[key][col] + raw.match(/\s*$/)[0];
    });
  }
  function swapAttrs(el) {
    ATTRS.forEach(a => { const v = el.getAttribute(a); if (v && D[norm(v)]) el.setAttribute(a, D[norm(v)][col]); });
  }

  function translatePage() {
    if (col < 0) return;
    document.title = t(document.title);
    ['meta[name="description"]', 'meta[property="og:title"]', 'meta[property="og:description"]'].forEach(s => {
      const m = document.querySelector(s);
      if (m) m.setAttribute('content', t(m.getAttribute('content')));
    });
    const og = document.querySelector('meta[property="og:locale"]');
    if (og) og.setAttribute('content', lang === 'en' ? 'en_US' : 'es_ES');
    const dev = document.querySelector('.dev-col');
    if (dev) swapAttrs(dev);
    ROOTS.forEach(s => document.querySelectorAll(s).forEach(root => {
      swapText(root);
      swapAttrs(root);
      root.querySelectorAll('*').forEach(swapAttrs);
    }));
  }

  /* PT / EN / ES picker in the header; changing it reloads the page on the same scene */
  function addPicker() {
    const bar = document.querySelector('.top-actions');
    if (!bar) return;
    const box = document.createElement('label');
    box.className = 'lang';
    box.innerHTML = `<span class="sr-only">${t('Idioma')}</span><svg class="ic" aria-hidden="true"><use href="#i-globe"/></svg><select id="langSel">${LANGS.map(l => `<option value="${l}"${l === lang ? ' selected' : ''}>${l.toUpperCase()}</option>`).join('')}</select>`;
    bar.insertBefore(box, bar.firstChild);
    box.querySelector('select').addEventListener('change', e => {
      const v = e.target.value;
      try { localStorage.setItem(KEY, v); } catch (err) {}
      const u = new URL(location.href);
      u.searchParams.set('lang', v);
      location.replace(u.href);
    });
  }

  /* ---------- money, numbers and dates ----------
     Outside Portuguese the example prices keep their figures (they are fictional) and are shown in US dollars,
     or in euros for Spanish-speaking visitors in Europe. ?cur=eur or ?cur=usd in the address picks one by hand. */
  const cur = (() => {
    if (col < 0) return 'BRL';
    let q = '';
    try { q = (new URLSearchParams(location.search).get('cur') || '').toUpperCase(); } catch (e) {}
    if (q === 'EUR' || q === 'USD') return q;
    return lang === 'es' && /^(Europe\/|Atlantic\/Canary|Africa\/Ceuta)/.test(tz) ? 'EUR' : 'USD';
  })();
  const loc = col < 0 ? 'pt-BR' : lang === 'en' ? 'en-US' : cur === 'EUR' ? 'es-ES' : 'es-419';
  const money = (n, d = 2) => n.toLocaleString(loc, { style: 'currency', currency: cur, currencyDisplay: cur === 'BRL' ? 'symbol' : 'narrowSymbol', minimumFractionDigits: d, maximumFractionDigits: d });
  /* Brazilian-formatted amounts written in the text ("R$ 1.234,90", "4,9", "1.200 m") in the visitor's format */
  const ptNum = (i, d) => +(i.replace(/\./g, '') + (d ? '.' + d : ''));
  function localize(s) {
    if (col < 0 || !/\d/.test(s)) return s;
    return s
      .replace(/R\$\s?(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{2}))?/g, (m, i, d) => money(ptNum(i, d), d ? 2 : 0))
      .replace(/(^|[^\d.,])(\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+,\d{1,2})(?![\d,]|\.\d)/g, (m, pre, n) => {
        const [i, d] = n.split(',');
        return pre + ptNum(i, d).toLocaleString(loc, { maximumFractionDigits: d ? d.length : 0, minimumFractionDigits: d ? d.length : 0 });
      });
  }

  /* ---------- example mini-sites ----------
     Their text is translated as it reaches the page, both the HTML and whatever the scripts draw later,
     with the dictionary in i18n-sites.js. A {0}, {1}… in a key stands for a value the script fills in
     (a name, a price, a date); that value is translated too when the dictionary has it. */
  const PATS = [];
  const LETTER = /[A-Za-zÀ-ÿ]/;
  let lower = null;
  function addPattern(k, v) {
    const parts = k.split(/(\{\d+\})/);
    const ph = parts.map(p => /^\{\d+\}$/.test(p));
    const first = ph.indexOf(true), last = ph.lastIndexOf(true);
    const lits = parts.filter((p, i) => !ph[i] && p);
    let src = '';
    parts.forEach((p, i) => {
      if (!ph[i]) { src += p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return; }
      const lead = !lits.length || parts.slice(0, i).every((q, j) => ph[j] || !q);
      const trail = parts.slice(i + 1).every((q, j) => ph[i + 1 + j] || !q);
      src += lead ? '(.*?)' : trail ? '(.*)' : '(.+?)';
    });
    if (first < 0 || !lits.length) return;
    const nums = parts.filter((p, i) => ph[i]).map(p => +p.slice(1, -1));
    PATS.push({
      re: new RegExp('^' + src + '$'),
      lit: lits.reduce((a, b) => (b.trim().length > a.length ? b.trim() : a), ''),
      size: lits.join('').length,
      nums,
      v
    });
  }
  /* a value glued to a word ("Fazenda" + "s") is not a match */
  function glued(m, p) {
    const lead = m[1], tail = m[m.length - 1], a = p.re.source;
    if (a.startsWith('^(.*?)') && lead && LETTER.test(lead.slice(-1)) && LETTER.test(m.input.charAt(lead.length))) return true;
    if (a.endsWith('(.*)$') && tail && LETTER.test(tail.charAt(0)) && LETTER.test(m.input.charAt(m.input.length - tail.length - 1))) return true;
    return false;
  }
  function byCase(s) {
    if (!lower) {
      lower = {};
      Object.keys(D).forEach(k => { const l = k.toLowerCase(); if (!(l in lower)) lower[l] = k; });
    }
    const k = lower[s.toLowerCase()];
    if (!k) return null;
    const v = D[k][col];
    if (s === s.toUpperCase() && s !== s.toLowerCase()) return v.toUpperCase();
    if (s.charAt(0) !== s.charAt(0).toUpperCase()) return v.charAt(0).toLowerCase() + v.slice(1);
    return v.charAt(0).toUpperCase() + v.slice(1);
  }
  /* one piece of text (already trimmed): its translation, or null */
  function tr(s, depth) {
    if (D[s]) return D[s][col];
    const c = byCase(s);
    if (c) return c;
    for (const p of PATS) {
      if (p.lit && !s.includes(p.lit)) continue;
      const m = p.re.exec(s);
      if (!m || glued(m, p)) continue;
      return p.v[col].replace(/\{(\d+)\}/g, (x, n) => {
        const val = (m[p.nums.indexOf(+n) + 1] || '').trim();
        return val && depth < 3 ? (tr(val, depth + 1) || pieces(val, depth + 1) || val) : val;
      });
    }
    return null;
  }
  /* "Grande · borda Catupiry", "2 cotas": translate the parts the dictionary knows */
  function pieces(s, depth) {
    const segs = s.split(' · ');
    if (segs.length > 1) {
      let hit = false;
      const out = segs.map(x => { const r = x && (tr(x, depth) || lead(x, depth)); if (r) hit = true; return r || x; });
      return hit ? out.join(' · ') : null;
    }
    return lead(s, depth);
  }
  function lead(s, depth) {
    const m = /^([+\-−]?\d[\d.,]*\s*[x×]?\s+|[½¼]\s*)(.+)$/.exec(s);
    if (!m) return null;
    const r = tr(m[2], depth);
    return r ? m[1] + r : null;
  }
  /* a whole text node or attribute: keeps its outer spaces and line breaks */
  function site(raw) {
    if (col < 0 || raw == null) return raw;
    const str = String(raw);
    if (str.includes('\n') && str.trim().includes('\n')) return str.split('\n').map(site).join('\n');
    const key = norm(str);
    if (!key) return str;
    let out = LETTER.test(key) ? (tr(key, 0) || pieces(key, 0)) : null;
    out = localize(out == null ? key : out);
    return out === key ? str : str.match(/^\s*/)[0] + out + str.match(/\s*$/)[0];
  }

  const SKIP = '.device .bar, .view[data-view="intro"], .view[data-view="seguranca"], .view[data-view="sua-vez"], script, style';
  const SITE_ATTRS = ['aria-label', 'title', 'placeholder', 'alt'];
  const done = new WeakMap();
  const MISS = new Set();
  function doText(n) {
    const p = n.parentElement;
    if (!p || p.closest(SKIP) || done.get(n) === n.nodeValue) return;
    const v = site(n.nodeValue);
    if (v !== n.nodeValue) n.nodeValue = v;
    else if (/[a-zà-ú]{3}/i.test(v) && v.trim().length > 1) MISS.add(norm(v));
    done.set(n, n.nodeValue);
  }
  function doAttr(el, a) {
    const v = el.getAttribute(a);
    if (!v) return;
    const seen = done.get(el) || {};
    if (seen[a] === v) return;
    const r = site(v);
    if (r !== v) el.setAttribute(a, r);
    seen[a] = r;
    done.set(el, seen);
  }
  function walk(root) {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1 || root.closest(SKIP)) return;
    SITE_ATTRS.forEach(a => doAttr(root, a));
    const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: n => (n.nodeType === 1 && n.matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)
    });
    while (w.nextNode()) {
      const n = w.currentNode;
      if (n.nodeType === 3) doText(n);
      else SITE_ATTRS.forEach(a => doAttr(n, a));
    }
  }
  /* called by i18n-sites.js with its dictionary, before the mini-sites' scripts run */
  function sites(dict) {
    if (col < 0) return;
    Object.keys(dict).forEach(k => {
      const v = dict[k].map(x => x.trim()), n = norm(k);
      if (/\{\d+\}/.test(n)) addPattern(n, v);
      else D[n] = v;
    });
    PATS.sort((a, b) => b.size - a.size);
    lower = null;
    const roots = ['#device', '#toast'].map(s => document.querySelector(s)).filter(Boolean);
    roots.forEach(walk);
    const mo = new MutationObserver(recs => recs.forEach(r => {
      if (r.type === 'childList') r.addedNodes.forEach(walk);
      else if (r.type === 'characterData') doText(r.target);
      else if (!r.target.closest(SKIP)) doAttr(r.target, r.attributeName);
    }));
    roots.forEach(el => mo.observe(el, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: SITE_ATTRS }));
  }

  /* for checking translations from the console: I18N.missing() lists tour text still in Portuguese,
     I18N.missing(true) the mini-site text seen so far that had no translation */
  function missing(sitesToo) {
    if (sitesToo) return [...MISS].filter(k => !Object.values(D).some(v => v[col] === k));
    const out = [];
    ROOTS.forEach(s => document.querySelectorAll(s).forEach(root => {
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const k = norm(w.currentNode.nodeValue);
        if (k && /[a-zà-ú]{3}/i.test(k) && !Object.values(D).some(v => v[col] === k) && !out.includes(k)) out.push(k);
      }
    }));
    return out;
  }

  translatePage();
  addPicker();
  window.I18N = { lang, loc, cur, t, fmt, money, site, sites, missing, tld: t('.com.br') };
})();
