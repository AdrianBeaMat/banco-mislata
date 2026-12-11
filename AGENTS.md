# Banco Mislata

Banco online para particulares y empresas, con panel para los trabajadores y conexión con VISA, con otros bancos y con las aplicaciones de las empresas clientes. Back en Spring Boot (`back/`) y front en Angular (`front/`).

## Órdenes
- Compilar y pasar los tests unitarios y de arquitectura: `mvn package` en `back/`.
- Tests de API y E2E: `npm run test:api` y `npm run test:e2e` en `tests/`, con la aplicación levantada y la base de datos recién borrada.

## Código
- La arquitectura la dice la wiki. Las skills de Java y Angular son generales: si dicen otra cosa, manda la wiki.
- Antes de crear o revisar código de `back/`, usa la skill `java-spring-framework`.
- Antes de crear o revisar código de `front/`, usa la skill `angular-developer` y, si toca componentes o temas de Material, `angular-material-developer`.
- Para preparar un plan, `/do-plan`; para aplicarlo, `do-plan-aplicar`. Los planes van en `agents_plans/`.
- Si un test falla mientras implementas, arregla el código, no el test.
- Si el usuario te corrige o cambia algo que hiciste, usa `do-wiki-update`: aplica la corrección, la escribe en la wiki y la commitea.

## Límites
- No hay `CLAUDE.md` en ningún sitio del repositorio: las instrucciones van aquí. Si una herramienta genera uno, se borra y lo útil pasa a este fichero.
- Todo lo que cambia el repositorio se hace con las skills de git: `do-git-issue-create` para empezar un issue, `do-git-commit` para commitear y subir, y `do-git-issue-close` para terminarlo. A mano solo consultas: `git status`, `git log`, `git diff`, `git worktree list`, `git branch -a`.
- Nunca `--force` ni `--no-verify`.

## Documentación del proyecto
La wiki está en `agents_wiki/` y su entrada es `agents_wiki/index.md`. Al empezar cualquier tarea, y siempre antes de escribir en ella, usa la skill `k-wiki`. Explora primero el código que toca la tarea y después lee:
- `agents_wiki/comun/arquitectura.md`: antes de un cambio que afecte al back y al front, o a cómo se comunican.
- `agents_wiki/back/arquitectura.md` y `agents_wiki/back/ADR.md`: antes de crear o cambiar cualquier cosa de `back/`.
- `agents_wiki/front/arquitectura.md` y `agents_wiki/front/ADR.md`: antes de crear o cambiar cualquier cosa de `front/`.
- `agents_wiki/front/dialogos.md`: antes de crear o abrir un diálogo.
- `agents_wiki/front/sistema-diseno/TEMA.md`: antes de escribir SCSS, clases o tokens.
