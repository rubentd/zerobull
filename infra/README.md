# Infraestructura de zerobull.agency

S3 privado + CloudFront (OAC) + ACM + Route 53. Todo en **us-east-1** (requisito de ACM para CloudFront).

## Pasos (una sola vez)

1. **Zona de Route 53** (omitir si ya existe):
   ```bash
   aws route53 create-hosted-zone --name zerobull.agency --caller-reference $(date +%s)
   ```
   Copiar los 4 nameservers del resultado y configurarlos en el registrador del dominio. Esperar la propagación (`dig NS zerobull.agency`).

2. **Desplegar el stack**:
   ```bash
   aws cloudformation deploy --region us-east-1 --stack-name zerobull-site \
     --template-file infra/site.yaml --capabilities CAPABILITY_NAMED_IAM \
     --parameter-overrides HostedZoneId=<ZONE_ID>
   ```
   La rama que puede desplegar es `master` (parámetro `GitHubBranch`).
   Si GitHub emite el `sub` con IDs inmutables (`repo:OWNER@ID/REPO@ID:...`), agregar `GitHubSubjectOverride=<ese sub>`.
   Si la cuenta ya tiene el proveedor OIDC de GitHub, agregar `CreateGitHubOidcProvider=false ExistingGitHubOidcProviderArn=<arn>`.
   El certificado se valida solo por DNS (10-30 min la primera vez).

3. **Variables del repo en GitHub** (Settings → Secrets and variables → Actions → Variables), con los outputs del stack:
   `AWS_DEPLOY_ROLE_ARN`, `S3_BUCKET`, `CLOUDFRONT_DISTRIBUTION_ID`.

4. Cada push a `master` construye y publica el sitio e invalida CloudFront.

## Notas
- `www.zerobull.agency` redirige 301 al apex.
- Las rutas tipo `/about` se resuelven a `/about/index.html` con una CloudFront Function.
- Costo estimado: pocos USD/mes (zona Route 53 $0.50 + tráfico).
