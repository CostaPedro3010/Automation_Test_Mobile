# Analise do desafio

## Resumo

O PDF pede automacao de testes mobile para o aplicativo `native-demo-app` do WebdriverIO. A solucao precisa conter 10 cenarios, Page Object, execucao Android/iOS, evidencias, relatorio e pipeline CI/CD.

## Requisitos extraidos

- Criar 10 cenarios de teste mobile.
- Cobrir login/cadastro, navegacao, formularios e mensagens de erro.
- Implementar Page Object para elementos e acoes.
- Parametrizar parte dos testes com arquivo JSON ou CSV.
- Configurar execucao em Android e iOS.
- Capturar screenshots automaticamente durante falhas.
- Gerar relatorios com resumo, screenshots, logs e ambiente.
- Configurar pipeline GitLab CI/CD.
- Entregar codigo fonte completo e README.

## Decisoes de implementacao

- Stack principal: JavaScript, WebdriverIO, Appium, Mocha, Chai e Allure.
- Massa de teste em JSON em `tests/data`.
- Page Objects em `tests/screenobjects`, separados por tela e componentes.
- Configuracoes WDIO separadas para Android local, iOS local e BrowserStack.
- Screenshots de falha salvos em `reports/screenshots` e anexados ao Allure via `browser.takeScreenshot()`.
- GitLab CI prioriza BrowserStack para execucao mobile remota, pois runners Linux comuns nao possuem emulador iOS e nem sempre suportam Android emulator com estabilidade.

## Matriz de cobertura

| Requisito | Cobertura |
| --- | --- |
| Login/Cadastro | Login valido, cadastro valido e validacoes negativas |
| Navegacao | Menu inferior abrindo Home, Forms, Swipe e Drag |
| Formularios | Input, switch, dropdown e botao com alerta |
| Mensagens de erro | Email invalido, senha curta e confirmacao divergente |
| Page Object | Telas e componentes isolados em classes |
| Data-driven | Dados em `tests/data/users.json` e `tests/data/forms.json` |
| Android/iOS | Configs locais dedicadas em `config/wdio.*.conf.js` |
| BrowserStack | Configs opcionais para Android e iOS |
| Evidencias | Screenshots e Allure Report |
| CI/CD | `.gitlab-ci.yml` com validacao e jobs remotos |

## Riscos e observacoes

- O app iOS publico do `native-demo-app` e voltado a simulador. Para BrowserStack em dispositivo iOS real, e necessario fornecer um `.ipa` assinado ou `bs://` ja enviado.
- A execucao local depende de Appium drivers instalados e emulador/simulador inicializado.
- Elementos nativos variam entre Android e iOS; por isso os Page Objects usam accessibility id sempre que possivel e tratam seletores especificos quando necessario.
