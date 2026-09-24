const GCP = [

{id:"gcp-setup", en:"Setup & authentication", ja:"初期設定と認証", sen:"Install, log in, projects, configurations, ADC", sja:"インストール・ログイン・プロジェクト・構成・ADC",
 items:[
 {c:"gcloud version\ngcloud components update", lv:1, p:"gcloud CLI",
  t:{en:"Check and update the CLI",ja:"CLI の確認と更新"},
  d:{en:"The gcloud CLI is versioned separately from the services it talks to, and new commands graduate from alpha to beta to GA over time. If a documented flag does not exist for you, an outdated CLI is the first thing to rule out.",
     ja:"gcloud CLI は操作対象のサービスとは別にバージョン管理され、コマンドは alpha → beta → GA と昇格していきます。ドキュメントにあるフラグが使えない場合、まず CLI が古いことを疑ってください。"},
  n:{en:"Installed via apt/yum? Update through the package manager instead — components update is disabled there.",ja:"apt/yum 版ではこのコマンドは無効です。パッケージマネージャで更新してください。"},
  o:"Google Cloud SDK 512.0.0\nbq 2.1.9\ngsutil 5.30"},

 {c:"gcloud init", lv:1, p:"gcloud CLI",
  t:{en:"The one-command first-time setup",ja:"初回セットアップはこれ 1 本"},
  d:{en:"Walks you through logging in, choosing a project and picking a default region and zone, then saves all of it as a named configuration. Everything it asks can be set individually later, but init is the fastest path from a fresh install to a working shell.",
     ja:"ログイン、プロジェクト選択、既定のリージョンとゾーン設定までを対話形式で行い、名前付き構成として保存します。個別設定も後から可能ですが、新規インストールから使える状態にする最短経路です。"}},

 {c:"gcloud auth login\ngcloud auth list", lv:1, p:"auth",
  t:{en:"Log your user account in",ja:"ユーザーアカウントでログイン"},
  d:{en:"Opens a browser and stores credentials for the gcloud command itself. This identity is what gcloud uses; it is not what your application code picks up when it runs locally — that is a separate credential, below.",
     ja:"ブラウザを開き、gcloud コマンド自身が使う資格情報を保存します。これは gcloud 用の ID であり、ローカルで動かすアプリのコードが拾うものとは別です。それは次の項目で扱います。"},
  f:[{k:"--no-launch-browser",en:"For SSH sessions and remote shells.",ja:"SSH 接続やリモートシェル向け。"},
     {k:"--update-adc",en:"Also write Application Default Credentials.",ja:"ADC も同時に書き込む。"}],
  o:"ACTIVE  ACCOUNT\n*       hanako@example.com"},

 {c:"gcloud auth application-default login", lv:1, p:"ADC",
  t:{en:"Give your local code credentials",ja:"ローカルのコードに資格情報を渡す"},
  d:{en:"Application Default Credentials are what client libraries look for when no service account is attached. On Cloud Run, GKE or Compute Engine the attached service account supplies them automatically, which is why code that works in production can still fail on your laptop until you run this.",
     ja:"ADC は、サービスアカウントが割り当てられていないときにクライアントライブラリが探す資格情報です。Cloud Run・GKE・Compute Engine では割り当て済みのサービスアカウントが自動で供給するため、本番で動くコードが手元だけ失敗する場合はこれが原因です。"},
  n:{en:"ADC on a laptop uses your full user permissions. Prefer impersonation to test what the service account can really do.",ja:"手元の ADC は自分の全権限で動きます。実際のサービスアカウント権限を試すには権限借用を使ってください。"}},

 {c:"gcloud config set project acme-prod-4821\ngcloud config set compute/region asia-northeast1\ngcloud config list", lv:1, p:"config",
  t:{en:"Set the defaults every command inherits",ja:"全コマンドが引き継ぐ既定値を設定"},
  d:{en:"Most commands need a project, and most resource commands need a region or zone. Setting them once removes a flag from every line you type afterwards, and list shows what is currently in force.",
     ja:"多くのコマンドはプロジェクトを、リソース系はリージョンやゾーンを必要とします。一度設定すれば以降のコマンドからフラグを省けます。list で現在有効な値を確認できます。"},
  o:"[compute]\nregion = asia-northeast1\n[core]\nproject = acme-prod-4821"},

 {c:"gcloud config configurations create staging\ngcloud config configurations activate staging\ngcloud config configurations list", lv:2, p:"config",
  t:{en:"Switch between projects and accounts cleanly",ja:"プロジェクトとアカウントを安全に切替"},
  d:{en:"A configuration bundles an account, project, region and zone under one name. Keeping prod and staging in separate configurations — and glancing at the active one before anything destructive — is the cheapest guard against running the right command against the wrong project.",
     ja:"構成はアカウント・プロジェクト・リージョン・ゾーンを 1 つの名前にまとめたものです。本番と検証を別構成にし、破壊的操作の前に有効な構成を確認する習慣が、宛先を間違える事故への最も安価な防御です。"},
  f:[{k:"--configuration=<name>",en:"Use one configuration for a single command.",ja:"1 コマンドだけ別構成で実行。"}]},

 {c:"gcloud services enable run.googleapis.com artifactregistry.googleapis.com\ngcloud services list --enabled", lv:1, p:"APIs",
  t:{en:"Turn on the APIs a project needs",ja:"必要な API を有効化する"},
  d:{en:"Every Google Cloud service is off by default in a new project. Most first-time failures are a PERMISSION_DENIED or SERVICE_DISABLED message that simply means the API was never enabled — enabling it is free, you pay only for usage.",
     ja:"新規プロジェクトでは各サービスが既定で無効です。初回に出る PERMISSION_DENIED や SERVICE_DISABLED の多くは、単に API が有効化されていないだけです。有効化自体は無料で、課金は利用量に対してのみ発生します。"},
  o:"Operation \"operations/acat.p2-...\" finished successfully."},

 {c:"gcloud auth print-access-token\ngcloud auth print-identity-token", lv:2, p:"tokens",
  t:{en:"Get a token for curl and quick tests",ja:"curl や検証用のトークンを取得"},
  d:{en:"An access token authorises calls to Google APIs; an identity token is what a private Cloud Run service or an IAP-protected endpoint wants in the Authorization header. Both are short-lived — print them inside the command, never into a file.",
     ja:"アクセストークンは Google API の呼び出しに、ID トークンは非公開の Cloud Run や IAP 保護のエンドポイントの Authorization ヘッダに使います。どちらも短命です。コマンド内で直接展開し、ファイルに保存しないでください。"},
  n:{en:"Tokens are credentials. Never paste them into an issue, a log or a chat.",ja:"トークンは資格情報です。Issue・ログ・チャットに貼らないこと。"}},

 {c:"gcloud compute instances list --format=\"table(name,zone,status)\"\ngcloud projects list --format=json | jq '.[].projectId'", lv:2, p:"output",
  t:{en:"Shape any command's output",ja:"あらゆる出力を整形する"},
  d:{en:"Every gcloud command accepts --format, so the same call can print a human table, JSON for a script, or a single value with --format='value(name)'. Pair it with --filter to select rows server-side rather than grepping.",
     ja:"すべての gcloud コマンドが --format を受け付けます。同じ呼び出しで人間向けの表、スクリプト向けの JSON、--format='value(name)' で単一の値を出せます。--filter と組み合わせれば grep せずサーバー側で絞り込めます。"},
  f:[{k:"--filter='status=RUNNING'",en:"Server-side row selection.",ja:"サーバー側で行を絞る。"},
     {k:"--format='value(name)'",en:"Bare values, ideal for shell loops.",ja:"値のみ。シェルのループ向け。"},
     {k:"--quiet",en:"Skip confirmation prompts in scripts.",ja:"スクリプトで確認プロンプトを省略。"}]},

 {c:"gcloud compute instances create test --dry-run\ngcloud beta run deploy api --source .", lv:2, p:"release tracks",
  t:{en:"Understand alpha, beta and GA tracks",ja:"alpha・beta・GA トラックを理解する"},
  d:{en:"Inserting alpha or beta before the command group reaches a newer, less stable surface with extra flags. Features graduate to the GA path over time, so a beta command in a script is a maintenance note to yourself.",
     ja:"コマンドグループの前に alpha や beta を入れると、より新しく安定度の低い機能面にアクセスできます。機能はやがて GA に昇格するため、スクリプト内の beta コマンドは将来の保守項目だと考えてください。"}}
]},

{id:"gcp-org", en:"Projects, billing & org", ja:"プロジェクト・課金・組織", sen:"The container everything else lives in", sja:"すべての土台となる入れ物",
 items:[
 {c:"gcloud projects create acme-prod-4821 --name=\"Acme Production\" --organization=123456789", lv:1, p:"Resource Manager",
  t:{en:"Create a project",ja:"プロジェクトを作成する"},
  d:{en:"A project is the unit of billing, quota, IAM and API enablement — resources cannot span one. The project ID is globally unique and permanent, while the display name can change, so pick an ID with an environment suffix you will not regret.",
     ja:"プロジェクトは課金・割り当て・IAM・API 有効化の単位で、リソースは複数プロジェクトにまたがれません。プロジェクト ID は全世界で一意かつ変更不可、表示名は変更可能です。環境名を含む後悔しない ID を選んでください。"},
  n:{en:"The project ID cannot be changed or reused after deletion. Decide the naming convention first.",ja:"プロジェクト ID は変更も再利用もできません。命名規則を先に決めてください。"}},

 {c:"gcloud billing accounts list\ngcloud billing projects link acme-prod-4821 --billing-account=01ABCD-234567-89EFGH", lv:1, p:"billing",
  t:{en:"Attach a billing account",ja:"請求先アカウントを紐づける"},
  d:{en:"Without a linked billing account most APIs refuse to run, even inside the free tier. Linking is also how you group projects for cost reporting, so match the account to how finance wants the invoice split.",
     ja:"請求先を紐づけないと、無料枠の範囲でも多くの API が動きません。紐づけはコストレポートのグループ分けでもあるため、経理が求める請求の切り分け方に合わせてください。"}},

 {c:"gcloud billing budgets create --billing-account=01ABCD-234567-89EFGH \\\n  --display-name=\"prod monthly\" --budget-amount=50000JPY \\\n  --threshold-rule=percent=0.5 --threshold-rule=percent=0.9", lv:2, p:"budgets",
  t:{en:"Get warned before the bill surprises you",ja:"請求に驚く前に警告を受け取る"},
  d:{en:"A budget does not cap spending — it fires notifications at the thresholds you set. To actually stop spend you wire the budget's Pub/Sub topic to a function that disables billing, which is a deliberate and disruptive action.",
     ja:"予算は支出を止めるものではなく、設定したしきい値で通知を送るものです。実際に止めるには、予算の Pub/Sub トピックから課金を無効化する関数を呼びます。影響の大きい意図的な操作です。"}},

 {c:"gcloud resource-manager folders create --display-name=\"Engineering\" --organization=123456789\ngcloud org-policies set-policy policy.yaml", lv:3, p:"governance",
  t:{en:"Structure the org and constrain it",ja:"組織を構造化し制約をかける"},
  d:{en:"Folders let IAM and org policies be inherited by everything beneath them. Constraints such as disabling service account key creation or restricting resource locations are far more reliable applied at a folder than repeated per project.",
     ja:"フォルダを使うと、配下すべてに IAM と組織ポリシーが継承されます。サービスアカウント鍵の作成禁止やリソースの地域制限といった制約は、プロジェクトごとに繰り返すよりフォルダ単位で適用するほうが確実です。"}},

 {c:"gcloud projects update acme-prod-4821 --update-labels=env=prod,team=platform,cost-center=1180", lv:2, p:"labels",
  t:{en:"Label everything you will later have to explain",ja:"後で説明を求められるものに札を付ける"},
  d:{en:"Labels flow into billing export and cost reports, so a consistent env / team / cost-center scheme is what makes 'which team spent this' answerable. Retrofitting labels across hundreds of resources is painful — set the convention on day one.",
     ja:"ラベルは課金エクスポートやコストレポートに流れるため、env / team / cost-center を統一しておくと「どのチームの支出か」に答えられます。数百のリソースに後付けするのは苦痛です。初日に規約を決めてください。"}},

 {c:"gcloud billing accounts describe 01ABCD-234567-89EFGH\ngcloud recommender recommendations list \\\n  --project=acme-prod-4821 --location=asia-northeast1-a \\\n  --recommender=google.compute.instance.MachineTypeRecommender", lv:3, p:"cost",
  t:{en:"Let Google point at the waste",ja:"無駄を Google に指摘させる"},
  d:{en:"Recommenders watch actual utilisation and suggest smaller machine types, idle resources to delete, and unattached disks. It is the least effortful cost reduction available, and the suggestions carry the observed metrics behind them.",
     ja:"Recommender は実際の使用率を監視し、より小さいマシンタイプ、削除すべき遊休リソース、未接続ディスクを提案します。最も手間のかからないコスト削減で、提案には根拠となる実測値が付きます。"}},

 {c:"gcloud projects delete acme-sandbox-7743\ngcloud projects undelete acme-sandbox-7743", lv:2, p:"lifecycle",
  t:{en:"Shut a project down",ja:"プロジェクトを停止する"},
  d:{en:"Deletion is scheduled, not immediate: the project sits in a pending state for about 30 days during which undelete restores it. This grace period is the safest way to decommission — stop paying now, keep the escape hatch.",
     ja:"削除は即時ではなく予約されます。約 30 日間は保留状態にあり、その間は undelete で復元できます。この猶予期間は最も安全な廃止手段です。課金は止まり、戻る道も残ります。"}}
]},

{id:"gcp-iam", en:"IAM, identity & secrets", ja:"IAM・ID・シークレット", sen:"Who can do what, and how code proves who it is", sja:"誰が何をできるか、コードはどう身元を示すか",
 items:[
 {c:"gcloud projects add-iam-policy-binding acme-prod-4821 \\\n  --member=\"user:hanako@example.com\" --role=\"roles/run.developer\"", lv:1, p:"IAM",
  t:{en:"Grant a role to a person",ja:"人にロールを付与する"},
  d:{en:"IAM binds a member to a role at a resource level, and permissions are additive and inherited downwards — a role granted at the project applies to every resource in it. There is no deny by default; to take access away you remove the binding.",
     ja:"IAM はメンバーとロールをリソース階層上で結びつけます。権限は加算式で下位に継承されるため、プロジェクトに付与したロールは配下の全リソースに及びます。既定の拒否はなく、権限を外すにはバインディングを削除します。"},
  f:[{k:"--member=serviceAccount:…",en:"Grant to a service account instead of a user.",ja:"ユーザーでなくサービスアカウントに付与。"},
     {k:"--member=group:…",en:"Grant to a Google group — the maintainable choice.",ja:"Google グループに付与。保守しやすい方法。"},
     {k:"--condition",en:"Time-bound or resource-scoped grants.",ja:"期限付き・対象限定の付与。"}]},

 {c:"gcloud iam service-accounts create api-runner \\\n  --display-name=\"Cloud Run API service account\"\ngcloud iam service-accounts list", lv:1, p:"service accounts",
  t:{en:"Create a machine identity",ja:"機械用の ID を作る"},
  d:{en:"A service account is the identity a workload runs as. Give each workload its own with only the roles it needs, instead of reusing the default Compute Engine service account, which historically carries the very broad Editor role.",
     ja:"サービスアカウントはワークロードが名乗る ID です。既定の Compute Engine サービスアカウント（従来から広すぎる Editor ロールを持ちます）を使い回さず、ワークロードごとに必要最小限のロールで用意してください。"}},

 {c:"gcloud run deploy api --service-account=api-runner@acme-prod-4821.iam.gserviceaccount.com\ngcloud iam service-accounts add-iam-policy-binding api-runner@acme-prod-4821.iam.gserviceaccount.com \\\n  --member=\"user:hanako@example.com\" --role=\"roles/iam.serviceAccountTokenCreator\"", lv:2, p:"service accounts",
  t:{en:"Attach an identity, and let a human borrow it",ja:"ID を割り当て、人が借りられるようにする"},
  d:{en:"Attaching a service account is how a workload gets credentials with no keys involved. Granting TokenCreator lets a named human impersonate it for debugging, which is auditable and revocable — unlike a downloaded key file.",
     ja:"サービスアカウントの割り当てにより、鍵なしでワークロードに資格情報が渡ります。TokenCreator を人に付与すればデバッグ時に権限を借用でき、ダウンロードした鍵ファイルと違い監査も取り消しも可能です。"}},

 {c:"gcloud run services describe api --format='value(status.url)' \\\n  --impersonate-service-account=api-runner@acme-prod-4821.iam.gserviceaccount.com", lv:2, p:"impersonation",
  t:{en:"Run a command as the service account",ja:"サービスアカウントとしてコマンドを実行"},
  d:{en:"The flag works on any gcloud command and is the correct way to test what a workload can actually do. If it fails here but works as you, the service account is missing a role — which is exactly what you wanted to find out.",
     ja:"このフラグはあらゆる gcloud コマンドで使え、ワークロードの実効権限を検証する正しい方法です。自分では成功しこれで失敗するなら、サービスアカウントにロールが足りないという明確な答えが得られます。"}},

 {c:"gcloud iam workload-identity-pools create github --location=global\ngcloud iam workload-identity-pools providers create-oidc github-actions \\\n  --workload-identity-pool=github --issuer-uri=\"https://token.actions.githubusercontent.com\"", lv:3, p:"Workload Identity",
  t:{en:"Let GitHub Actions in without a key file",ja:"鍵ファイルなしで GitHub Actions を通す"},
  d:{en:"Workload Identity Federation trades a GitHub OIDC token for short-lived Google credentials, so no service account key ever exists to leak or rotate. Scope the provider by repository, or any repo on GitHub could request a token.",
     ja:"Workload Identity 連携は GitHub の OIDC トークンを短命な Google 資格情報と交換します。漏洩や更新の対象となる鍵ファイルが存在しません。リポジトリ単位で条件を絞らないと、GitHub 上の任意のリポジトリが要求できてしまいます。"},
  n:{en:"Always add an attribute condition pinning the repository and branch.",ja:"リポジトリとブランチを固定する属性条件を必ず付けてください。"}},

 {c:"echo -n \"s3cr3t\" | gcloud secrets create db-password --data-file=-\ngcloud secrets versions access latest --secret=db-password", lv:2, p:"Secret Manager",
  t:{en:"Store a secret properly",ja:"シークレットを正しく保管する"},
  d:{en:"Secret Manager versions every value, encrypts it at rest, and logs each access. Mount it into Cloud Run or read it at start-up rather than baking secrets into an image or an environment variable in your source.",
     ja:"Secret Manager は値をバージョン管理し、保存時に暗号化し、アクセスを記録します。イメージやソース内の環境変数に埋め込まず、Cloud Run にマウントするか起動時に読み込んでください。"},
  o:"Created version [1] of the secret [db-password]."},

 {c:"gcloud kms keyrings create app --location=asia-northeast1\ngcloud kms keys create db --keyring=app --location=asia-northeast1 --purpose=encryption\ngcloud kms keys versions destroy 1 --key=db --keyring=app --location=asia-northeast1", lv:3, p:"Cloud KMS",
  t:{en:"Hold your own encryption keys",ja:"暗号鍵を自分で保有する"},
  d:{en:"Customer-managed keys let you encrypt storage buckets, disks and databases with a key you can rotate and, crucially, destroy. Destroying the key makes the data unreadable, which is how some compliance regimes define deletion.",
     ja:"顧客管理鍵を使うと、ストレージ・ディスク・データベースを、自分で更新でき、かつ破棄できる鍵で暗号化できます。鍵を破棄するとデータは読めなくなり、一部のコンプライアンス要件ではこれを削除と定義します。"}},

 {c:"gcloud projects get-iam-policy acme-prod-4821 --format=json > policy.json\ngcloud asset search-all-iam-policies --scope=projects/acme-prod-4821 \\\n  --query=\"policy:roles/owner\"", lv:3, p:"audit",
  t:{en:"Find out who actually has access",ja:"実際に誰が権限を持つか調べる"},
  d:{en:"Because permissions inherit from the organisation down, the bindings on one project are only part of the picture. Cloud Asset Inventory searches across the hierarchy, which is how you find the forgotten Owner grant on a folder.",
     ja:"権限は組織から下位へ継承されるため、1 プロジェクトのバインディングだけでは全体像になりません。Cloud Asset Inventory は階層横断で検索でき、フォルダに残った忘れられた Owner 付与を見つけられます。"}}
]},

{id:"gcp-compute", en:"Compute Engine", ja:"Compute Engine", sen:"Virtual machines, disks, images, scaling groups", sja:"仮想マシン・ディスク・イメージ・スケーリング",
 items:[
 {c:"gcloud compute instances create web-1 \\\n  --zone=asia-northeast1-a --machine-type=e2-medium \\\n  --image-family=debian-12 --image-project=debian-cloud", lv:1, p:"Compute Engine",
  t:{en:"Launch a virtual machine",ja:"仮想マシンを起動する"},
  d:{en:"Using --image-family rather than a pinned image name means you always get the latest patched build of that OS. The zone decides both the physical failure domain and where the boot disk lives, so a zonal outage takes the VM with it.",
     ja:"イメージ名を固定せず --image-family を使うと、常にその OS の最新パッチ適用版が選ばれます。ゾーンは物理的な障害範囲とブートディスクの所在を決めるため、ゾーン障害時は VM ごと停止します。"},
  f:[{k:"--machine-type",en:"e2 for general use, n2/c3 for performance, t2d for price-performance.",ja:"汎用は e2、性能重視は n2/c3、価格性能比は t2d。"},
     {k:"--metadata-from-file startup-script=…",en:"Run a script on every boot.",ja:"起動のたびにスクリプトを実行。"},
     {k:"--service-account",en:"The identity the VM's code runs as.",ja:"VM 上のコードが名乗る ID。"},
     {k:"--tags",en:"Labels that firewall rules target.",ja:"ファイアウォール規則が対象にするタグ。"}],
  o:"NAME   ZONE               MACHINE_TYPE  STATUS\nweb-1  asia-northeast1-a  e2-medium     RUNNING"},

 {c:"gcloud compute ssh web-1 --zone=asia-northeast1-a\ngcloud compute scp ./app.tar.gz web-1:~/ --zone=asia-northeast1-a", lv:1, p:"access",
  t:{en:"Connect without managing keys",ja:"鍵を管理せず接続する"},
  d:{en:"gcloud generates an SSH key pair, publishes it to project metadata or OS Login, and connects. With OS Login enabled, access is controlled by IAM roles instead of scattered public keys, and revoking a person's IAM removes their shell access everywhere at once.",
     ja:"gcloud が SSH 鍵を生成し、プロジェクトメタデータまたは OS Login に登録して接続します。OS Login を有効にすると、散在する公開鍵ではなく IAM ロールでアクセスを制御でき、IAM を外すだけで全 VM のシェルアクセスを一括で失効させられます。"},
  f:[{k:"--tunnel-through-iap",en:"Reach a VM with no public IP.",ja:"パブリック IP のない VM に到達。"}]},

 {c:"gcloud compute instances create batch-1 \\\n  --provisioning-model=SPOT --instance-termination-action=DELETE \\\n  --machine-type=n2-standard-8 --zone=asia-northeast1-a", lv:2, p:"cost",
  t:{en:"Run interruptible work at a fraction of the price",ja:"中断可能な処理を大幅な割引で回す"},
  d:{en:"Spot VMs cost far less but can be reclaimed with 30 seconds' notice. They suit batch jobs, CI runners and rendering — anything that can checkpoint and resume — and are wrong for anything holding state or serving users.",
     ja:"Spot VM は大幅に安価ですが、30 秒の通知で回収されることがあります。チェックポイントと再開が可能なバッチ処理・CI ランナー・レンダリングに向き、状態を保持するものやユーザーに応答するものには不適です。"}},

 {c:"gcloud compute disks snapshot web-1 --snapshot-names=web-1-$(date +%Y%m%d) --zone=asia-northeast1-a\ngcloud compute resource-policies create snapshot-schedule daily \\\n  --region=asia-northeast1 --max-retention-days=14 --daily-schedule --start-time=18:00", lv:2, p:"disks",
  t:{en:"Back disks up, on a schedule",ja:"ディスクをスケジュールでバックアップ"},
  d:{en:"Snapshots are incremental and can restore into a new disk in any zone. A one-off snapshot before a risky change is good practice; a schedule policy attached to the disk is what actually survives the incident nobody predicted.",
     ja:"スナップショットは増分方式で、任意のゾーンの新しいディスクに復元できます。危険な変更の前に手動で取るのは良い習慣ですが、実際に予期せぬ障害を乗り切るのはディスクに紐づけたスケジュールポリシーです。"}},

 {c:"gcloud compute instance-templates create web-tpl \\\n  --machine-type=e2-medium --image-family=debian-12 --image-project=debian-cloud\ngcloud compute instance-groups managed create web-mig \\\n  --template=web-tpl --size=3 --zone=asia-northeast1-a", lv:2, p:"MIG",
  t:{en:"Run a fleet instead of a pet",ja:"1 台を可愛がらず群として運用する"},
  d:{en:"A managed instance group creates VMs from a template, replaces unhealthy ones automatically, and rolls out template changes gradually. Once you have two of anything, this is the shape it should take.",
     ja:"マネージドインスタンスグループはテンプレートから VM を作り、不健全なものを自動で置き換え、テンプレート変更を段階的に適用します。同じものが 2 台になった時点で、この形に移すべきです。"}},

 {c:"gcloud compute instance-groups managed set-autoscaling web-mig \\\n  --zone=asia-northeast1-a --max-num-replicas=10 --min-num-replicas=2 \\\n  --target-cpu-utilization=0.6 --cool-down-period=90", lv:3, p:"autoscaling",
  t:{en:"Scale on load",ja:"負荷に応じて台数を増減する"},
  d:{en:"The autoscaler adds instances while average CPU sits above the target and removes them when it falls, waiting out the cool-down so a slow boot does not trigger a second scale-up. Scaling on request rate or a custom metric is often a truer signal than CPU.",
     ja:"オートスケーラーは平均 CPU が目標を超える間は台数を増やし、下回れば減らします。クールダウンにより、起動の遅さが二重のスケールアップを招くのを防ぎます。CPU よりリクエスト数やカスタム指標のほうが実態に近い場合も多くあります。"}},

 {c:"gcloud compute instances stop web-1 --zone=asia-northeast1-a\ngcloud compute instances set-machine-type web-1 --machine-type=e2-standard-4 --zone=asia-northeast1-a\ngcloud compute instances start web-1 --zone=asia-northeast1-a", lv:1, p:"lifecycle",
  t:{en:"Resize a VM",ja:"VM のサイズを変更する"},
  d:{en:"Machine type changes need the instance stopped. A stopped VM costs nothing for CPU and memory but you keep paying for its persistent disk and any reserved static IP, which is the usual source of a bill for something you thought was off.",
     ja:"マシンタイプの変更には停止が必要です。停止中は CPU とメモリの課金は止まりますが、永続ディスクと予約済み静的 IP は課金が続きます。止めたはずのものに請求が出る典型的な原因です。"}},

 {c:"gcloud compute images create web-golden-v3 --source-disk=web-1 --source-disk-zone=asia-northeast1-a \\\n  --family=web-golden", lv:3, p:"images",
  t:{en:"Bake a golden image",ja:"ゴールデンイメージを作る"},
  d:{en:"Capturing a configured disk as a custom image makes new instances boot ready, instead of running a long startup script every time. Version the family so a rollback is just pointing the template at the previous image.",
     ja:"設定済みディスクをカスタムイメージ化すると、毎回長い起動スクリプトを走らせず、すぐ使える状態で VM が立ち上がります。ファミリーでバージョン管理すれば、ロールバックはテンプレートの参照先を戻すだけです。"}}
]},

{id:"gcp-storage", en:"Cloud Storage", ja:"Cloud Storage", sen:"Buckets, transfers, lifecycle, signed access", sja:"バケット・転送・ライフサイクル・署名付きアクセス",
 items:[
 {c:"gcloud storage buckets create gs://acme-app-assets \\\n  --location=asia-northeast1 --uniform-bucket-level-access \\\n  --public-access-prevention", lv:1, p:"Cloud Storage",
  t:{en:"Create a bucket the safe way",ja:"安全な既定でバケットを作る"},
  d:{en:"Bucket names are globally unique across all of Google Cloud. Uniform access removes per-object ACLs so IAM alone governs the bucket, and public access prevention makes accidental world-readable data impossible — both are far easier set at creation.",
     ja:"バケット名は Google Cloud 全体で一意です。均一アクセスにするとオブジェクト単位の ACL がなくなり IAM だけで制御でき、公開アクセス防止により誤って全世界公開になる事故を防げます。どちらも作成時に設定するほうが簡単です。"},
  n:{en:"gsutil still works but gcloud storage is the current, faster CLI.",ja:"gsutil も動きますが、現行かつ高速なのは gcloud storage です。"}},

 {c:"gcloud storage cp ./report.pdf gs://acme-app-assets/reports/\ngcloud storage cp -r gs://acme-app-assets/reports ./local-copy", lv:1, p:"transfer",
  t:{en:"Copy files in and out",ja:"ファイルを出し入れする"},
  d:{en:"cp handles single files and, with -r, whole prefixes. Cloud Storage has no real directories — the slashes in an object name are just part of the name, which is why listing a 'folder' is a prefix query.",
     ja:"cp は単一ファイルを、-r を付ければプレフィックス全体を扱います。Cloud Storage に本当のディレクトリはなく、オブジェクト名のスラッシュは名前の一部にすぎません。フォルダの一覧がプレフィックス検索になるのはそのためです。"}},

 {c:"gcloud storage rsync -r -d ./dist gs://acme-app-site", lv:2, p:"transfer",
  t:{en:"Mirror a directory, transferring only what changed",ja:"差分だけ転送してディレクトリを同期"},
  d:{en:"rsync compares both sides and moves only the differences, which turns a site deploy into a few seconds. -d deletes destination objects that no longer exist locally — powerful and unforgiving, so dry-run it first.",
     ja:"rsync は両側を比較し差分だけを転送するため、サイトのデプロイが数秒で終わります。-d はローカルに無いオブジェクトを削除先から消します。強力で容赦がないため、まずドライランを。"},
  f:[{k:"-n",en:"Dry run — always use this before -d.",ja:"ドライラン。-d の前には必ず。"},
     {k:"-d",en:"Delete destination objects missing from the source.",ja:"転送元に無いオブジェクトを削除。"}]},

 {c:"gcloud storage buckets update gs://acme-app-assets --versioning\ngcloud storage ls -a gs://acme-app-assets/reports/q3.pdf", lv:2, p:"versioning",
  t:{en:"Keep overwritten objects",ja:"上書きされたオブジェクトを保持する"},
  d:{en:"With versioning on, an overwrite or delete keeps the old generation instead of discarding it, and -a lists them. This is the cheapest protection against a bad deploy or a script that wrote to the wrong prefix.",
     ja:"バージョニングを有効にすると、上書きや削除でも旧世代が保持され、-a で一覧できます。誤ったデプロイや、間違ったプレフィックスに書き込んだスクリプトへの最も安価な備えです。"}},

 {c:"gcloud storage buckets update gs://acme-app-assets --lifecycle-file=lifecycle.json\n# lifecycle.json: age 30 -> NEARLINE, age 365 -> delete", lv:2, p:"lifecycle",
  t:{en:"Move cold data down the price tiers automatically",ja:"古いデータを自動で安い階層へ移す"},
  d:{en:"Standard, Nearline, Coldline and Archive trade retrieval cost for storage cost. A lifecycle rule that ages logs into Coldline and deletes them after a retention period usually cuts a storage bill without anyone changing their habits.",
     ja:"Standard・Nearline・Coldline・Archive は取り出し費用と保管費用のトレードオフです。ログを Coldline へ移し、保持期間後に削除するルールだけで、運用を変えずに保管費を下げられることがほとんどです。"}},

 {c:"gcloud storage sign-url gs://acme-app-assets/reports/q3.pdf \\\n  --private-key-file=key.json --duration=15m", lv:3, p:"signed URLs",
  t:{en:"Share one private object, temporarily",ja:"非公開オブジェクトを期限付きで共有"},
  d:{en:"A signed URL grants anyone holding it access to exactly that object until it expires, with no Google account required. It is the right answer to 'let this customer download their invoice' — never make the bucket public for it.",
     ja:"署名付き URL は、その URL を持つ人に、期限までその 1 オブジェクトへのアクセスだけを許します。Google アカウントは不要です。「この顧客だけに請求書を渡したい」への正解であり、そのためにバケットを公開してはいけません。"}},

 {c:"gcloud storage buckets add-iam-policy-binding gs://acme-app-assets \\\n  --member=serviceAccount:api-runner@acme-prod-4821.iam.gserviceaccount.com \\\n  --role=roles/storage.objectViewer", lv:2, p:"access",
  t:{en:"Grant read access to one workload",ja:"1 つのワークロードに読み取りを許可"},
  d:{en:"objectViewer reads objects; objectAdmin writes and deletes; the legacy admin roles also change bucket settings. Granting at the bucket rather than the project keeps a compromised workload from reaching every bucket you own.",
     ja:"objectViewer は読み取り、objectAdmin は書き込みと削除、従来の admin 系はバケット設定まで変更できます。プロジェクトではなくバケット単位で付与すれば、侵害されたワークロードが全バケットに届くのを防げます。"}},

 {c:"gcloud storage buckets update gs://acme-app-assets --retention-period=7y\ngcloud storage buckets update gs://acme-app-assets --lock-retention-period", lv:3, p:"compliance",
  t:{en:"Make data undeletable for a fixed period",ja:"一定期間、削除不能にする"},
  d:{en:"A retention policy blocks deletion until each object reaches the given age. Locking it is permanent — not even a project owner can shorten it afterwards, which is the point for regulatory retention and also the reason to be very sure first.",
     ja:"保持ポリシーは、各オブジェクトが指定期間に達するまで削除を禁じます。ロックは恒久的で、プロジェクトオーナーでも後から短縮できません。規制対応の要点であると同時に、実行前に十分確認すべき理由でもあります。"},
  n:{en:"A locked retention policy cannot be undone. The bucket cannot be deleted until every object ages out.",ja:"ロックした保持ポリシーは取り消せません。全オブジェクトが期限に達するまでバケットも削除できません。"}}
]},

{id:"gcp-network", en:"Networking", ja:"ネットワーク", sen:"VPC, firewalls, NAT, load balancing, DNS", sja:"VPC・ファイアウォール・NAT・負荷分散・DNS",
 items:[
 {c:"gcloud compute networks create prod-vpc --subnet-mode=custom\ngcloud compute networks subnets create tokyo-a \\\n  --network=prod-vpc --region=asia-northeast1 --range=10.10.0.0/20", lv:2, p:"VPC",
  t:{en:"Build a network you chose the shape of",ja:"自分で設計したネットワークを作る"},
  d:{en:"The auto-mode network a new project ships with creates a subnet in every region with fixed ranges that often collide with on-premises addressing. Custom mode means you decide the regions and CIDR blocks, which matters as soon as a VPN or peering appears.",
     ja:"新規プロジェクトの自動モードネットワークは全リージョンに固定範囲のサブネットを作り、オンプレミスのアドレスと衝突しがちです。カスタムモードならリージョンと CIDR を自分で決められ、VPN やピアリングを使う段階で効いてきます。"}},

 {c:"gcloud compute firewall-rules create allow-http \\\n  --network=prod-vpc --allow=tcp:80,tcp:443 \\\n  --source-ranges=0.0.0.0/0 --target-tags=web", lv:1, p:"firewall",
  t:{en:"Open a port to tagged instances only",ja:"タグの付いた VM にだけポートを開ける"},
  d:{en:"Rules match on network tags or service accounts rather than IP addresses, so a new VM inherits the policy by wearing the tag. Prefer target service accounts over tags in sensitive networks, since anyone who can edit a VM can add a tag.",
     ja:"ルールは IP ではなくネットワークタグやサービスアカウントで対象を選ぶため、新しい VM はタグを付けるだけでポリシーを継承します。VM を編集できる人はタグも付けられるため、重要なネットワークではタグよりサービスアカウント指定を推奨します。"},
  f:[{k:"--priority",en:"Lower numbers win. Default 1000.",ja:"数値が小さいほど優先。既定は 1000。"},
     {k:"--direction=EGRESS",en:"Restrict outbound traffic too.",ja:"外向き通信も制限する。"}]},

 {c:"gcloud compute routers create nat-router --network=prod-vpc --region=asia-northeast1\ngcloud compute routers nats create tokyo-nat --router=nat-router \\\n  --region=asia-northeast1 --auto-allocate-nat-external-ips \\\n  --nat-all-subnet-ip-ranges", lv:2, p:"Cloud NAT",
  t:{en:"Let private VMs reach the internet",ja:"内部 VM から外部へ出られるようにする"},
  d:{en:"A VM without an external IP cannot download packages or call an API. Cloud NAT gives outbound-only access with no inbound exposure, which is the default posture every production VM should have.",
     ja:"外部 IP を持たない VM はパッケージ取得も外部 API 呼び出しもできません。Cloud NAT は受信を開けずに送信のみを許可します。本番 VM が既定で取るべき構成です。"}},

 {c:"gcloud compute addresses create web-ip --global\ngcloud compute addresses describe web-ip --global --format='value(address)'", lv:2, p:"addresses",
  t:{en:"Reserve an IP that will not change",ja:"変わらない IP を予約する"},
  d:{en:"An ephemeral IP is released when the resource stops, which breaks DNS records and allowlists. Reserve it first — and remember an unattached reserved address still bills, so release ones you stop using.",
     ja:"エフェメラル IP はリソース停止時に解放され、DNS レコードや許可リストが壊れます。先に予約してください。ただし未接続の予約アドレスにも課金が続くため、不要になったら解放してください。"}},

 {c:"gcloud compute backend-services create web-backend --global --protocol=HTTP\ngcloud compute url-maps create web-map --default-service=web-backend\ngcloud compute target-http-proxies create web-proxy --url-map=web-map\ngcloud compute forwarding-rules create web-fr --global --target-http-proxy=web-proxy --ports=80 --address=web-ip", lv:3, p:"load balancing",
  t:{en:"Assemble a global HTTP load balancer",ja:"グローバル HTTP ロードバランサを組む"},
  d:{en:"Google's load balancer is built from separate pieces: a forwarding rule takes the traffic, a proxy terminates it, a URL map routes it, and backend services hold the instances. Verbose to create, but each piece is independently changeable — you can swap backends behind a live URL map with no downtime.",
     ja:"Google のロードバランサは部品の組み合わせです。転送ルールが受け、プロキシが終端し、URL マップが振り分け、バックエンドサービスが実体を持ちます。作成は冗長ですが各部品を独立に変更でき、稼働中の URL マップの背後でバックエンドを無停止で入れ替えられます。"}},

 {c:"gcloud compute ssl-certificates create web-cert --domains=app.example.com --global", lv:2, p:"TLS",
  t:{en:"Get a managed certificate",ja:"マネージド証明書を取得する"},
  d:{en:"Google provisions and renews the certificate for you once the domain's DNS points at the load balancer. Provisioning stays in a pending state until that resolves, which is the usual reason a new HTTPS endpoint returns an error for the first half hour.",
     ja:"ドメインの DNS がロードバランサを指していれば、Google が証明書の取得と更新を行います。名前解決が通るまで provisioning のままで、新しい HTTPS エンドポイントが最初の 30 分ほどエラーを返す典型的な理由です。"}},

 {c:"gcloud dns managed-zones create example --dns-name=example.com. --description=\"prod\"\ngcloud dns record-sets create app.example.com. --zone=example --type=A --ttl=300 --rrdatas=34.120.0.1", lv:2, p:"Cloud DNS",
  t:{en:"Point a name at your service",ja:"ドメイン名をサービスに向ける"},
  d:{en:"Creating the zone gives you nameservers that must be set at your domain registrar before anything resolves. Keep TTLs low before a migration and raise them afterwards, so a cut-over propagates in minutes rather than a day.",
     ja:"ゾーンを作るとネームサーバーが払い出され、レジストラ側で設定するまで名前解決は始まりません。移行前は TTL を短く、完了後に戻すと、切り替えが 1 日ではなく数分で伝播します。"}},

 {c:"gcloud compute networks peerings create to-data \\\n  --network=prod-vpc --peer-project=acme-data-9911 --peer-network=data-vpc", lv:3, p:"peering",
  t:{en:"Connect two VPCs privately",ja:"2 つの VPC を非公開で接続する"},
  d:{en:"Peering routes traffic between networks over Google's backbone without public IPs or a VPN. It is not transitive — A peered to B and B to C does not let A reach C — and the CIDR ranges must not overlap, which is why custom subnets matter early.",
     ja:"ピアリングはパブリック IP も VPN も使わず、Google のバックボーン経由で通信させます。推移的ではなく、A–B と B–C があっても A から C には届きません。CIDR の重複も不可で、早い段階でカスタムサブネットが重要になる理由です。"}}
]},

{id:"gcp-serverless", en:"Serverless & events", ja:"サーバーレスとイベント", sen:"Cloud Run, Functions, Pub/Sub, schedulers", sja:"Cloud Run・Functions・Pub/Sub・スケジューラ",
 items:[
 {c:"gcloud run deploy api --source . --region=asia-northeast1 --allow-unauthenticated", lv:1, p:"Cloud Run",
  t:{en:"Deploy a container straight from source",ja:"ソースからそのままデプロイする"},
  d:{en:"With --source, Cloud Build detects the language, builds an image, pushes it to Artifact Registry and deploys it. You get an HTTPS URL, automatic TLS, and scaling to zero when idle — the shortest path from code to a running public service.",
     ja:"--source を付けると、Cloud Build が言語を判別してイメージをビルドし、Artifact Registry に push してデプロイします。HTTPS の URL と自動 TLS が付き、アイドル時はゼロまで縮小します。コードから公開サービスまでの最短経路です。"},
  f:[{k:"--no-allow-unauthenticated",en:"Private: callers need an identity token.",ja:"非公開。呼び出しに ID トークンが必要。"},
     {k:"--min-instances=1",en:"Keep one warm to remove cold starts — this costs money.",ja:"1 台を常時起動しコールドスタートを排除。課金あり。"},
     {k:"--concurrency",en:"Requests served per instance at once.",ja:"1 インスタンスの同時処理リクエスト数。"},
     {k:"--set-secrets",en:"Mount a Secret Manager value as a file or env var.",ja:"Secret Manager の値をファイル／環境変数として渡す。"}],
  o:"Service [api] revision [api-00007-kip] has been deployed\nand is serving 100 percent of traffic.\nService URL: https://api-x7k2qp-an.a.run.app"},

 {c:"gcloud run deploy api --source . --no-traffic --tag=canary\ngcloud run services update-traffic api --to-tags=canary=10", lv:3, p:"Cloud Run",
  t:{en:"Ship a canary, then shift traffic",ja:"カナリアを出し、段階的に流す"},
  d:{en:"Every deploy creates an immutable revision. Deploying with --no-traffic and a tag gives the new revision its own testable URL while production keeps serving, and update-traffic then moves any percentage across — or all the way back in one command.",
     ja:"デプロイのたびに不変のリビジョンが作られます。--no-traffic とタグを付ければ、本番を維持したまま新リビジョン専用の URL で検証でき、update-traffic で任意の割合を移せます。1 コマンドで全量を戻すこともできます。"}},

 {c:"gcloud functions deploy resize-image --gen2 --runtime=nodejs20 \\\n  --region=asia-northeast1 --source=. --entry-point=resize \\\n  --trigger-bucket=acme-app-uploads", lv:2, p:"Cloud Functions",
  t:{en:"Run a function when something happens",ja:"何かが起きたら関数を動かす"},
  d:{en:"Second-generation functions run on Cloud Run underneath, so they inherit its concurrency and longer timeouts. A bucket trigger fires on every object written, which is the classic thumbnail, virus-scan or ingest pipeline.",
     ja:"第 2 世代の関数は内部的に Cloud Run 上で動くため、同時実行や長いタイムアウトを引き継ぎます。バケットトリガーはオブジェクトが書き込まれるたびに発火し、サムネイル生成・ウイルススキャン・取り込み処理の定番です。"},
  f:[{k:"--trigger-http",en:"Plain HTTP endpoint.",ja:"通常の HTTP エンドポイント。"},
     {k:"--trigger-topic",en:"Fire on a Pub/Sub message.",ja:"Pub/Sub メッセージで発火。"}]},

 {c:"gcloud pubsub topics create orders\ngcloud pubsub subscriptions create orders-worker --topic=orders --ack-deadline=60\ngcloud pubsub topics publish orders --message='{\"id\":128}'", lv:2, p:"Pub/Sub",
  t:{en:"Decouple producers from consumers",ja:"送り手と受け手を切り離す"},
  d:{en:"Publishers write to a topic and every subscription gets its own copy, so adding a second consumer needs no change to the producer. Delivery is at-least-once, which means your handler must be idempotent — the same message will eventually arrive twice.",
     ja:"送信側はトピックに書き込み、各サブスクリプションが自分のコピーを受け取るため、受け手を増やしても送信側の変更は不要です。配信は最低 1 回保証のため、ハンドラは冪等である必要があります。同じメッセージはいずれ 2 回届きます。"},
  f:[{k:"--push-endpoint",en:"Push to an HTTPS URL instead of pulling.",ja:"取得型でなく HTTPS へ push する。"},
     {k:"--dead-letter-topic",en:"Park messages that keep failing.",ja:"失敗し続けるメッセージを退避。"}]},

 {c:"gcloud scheduler jobs create http nightly-report \\\n  --location=asia-northeast1 --schedule=\"0 3 * * *\" --time-zone=\"Asia/Tokyo\" \\\n  --uri=\"https://api-x7k2qp-an.a.run.app/report\" \\\n  --oidc-service-account-email=scheduler@acme-prod-4821.iam.gserviceaccount.com", lv:2, p:"Cloud Scheduler",
  t:{en:"Cron, without a server to keep alive",ja:"サーバーを維持しない cron"},
  d:{en:"Scheduler calls an HTTP endpoint, a Pub/Sub topic or an App Engine handler on a cron expression, with retries. The OIDC flag makes it authenticate as a service account so the target can stay private rather than open to the internet.",
     ja:"Scheduler は cron 式に従って HTTP エンドポイント・Pub/Sub トピック・App Engine ハンドラを呼び、再試行も行います。OIDC を指定するとサービスアカウントとして認証するため、呼び先を公開せず非公開のままにできます。"}},

 {c:"gcloud tasks queues create emails --location=asia-northeast1\ngcloud tasks create-http-task --queue=emails --location=asia-northeast1 \\\n  --url=https://api-x7k2qp-an.a.run.app/send --schedule-time=2026-09-25T09:00:00Z", lv:3, p:"Cloud Tasks",
  t:{en:"Queue work with rate control and retries",ja:"流量制御と再試行付きで作業を並べる"},
  d:{en:"Where Pub/Sub broadcasts events, Tasks dispatches individual units of work with per-queue rate limits, per-task scheduling and retry policies. It is the right tool when a downstream API has a rate limit you must respect.",
     ja:"Pub/Sub がイベントを配信するのに対し、Tasks は個々の作業単位を、キュー単位のレート制限・タスク単位の実行時刻・再試行ポリシー付きで送出します。下流 API のレート制限を守る必要があるときの適任です。"}},

 {c:"gcloud eventarc triggers create bq-loaded \\\n  --location=asia-northeast1 --destination-run-service=api \\\n  --event-filters=\"type=google.cloud.audit.log.v1.written\" \\\n  --event-filters=\"serviceName=bigquery.googleapis.com\" \\\n  --service-account=eventarc@acme-prod-4821.iam.gserviceaccount.com", lv:3, p:"Eventarc",
  t:{en:"React to almost any Google Cloud event",ja:"ほぼあらゆる GCP イベントに反応する"},
  d:{en:"Eventarc turns audit logs and service events into CloudEvents delivered to Cloud Run or Workflows. Because it can subscribe to audit logs, you can trigger on things that have no native trigger at all — a table loaded, an IAM policy changed.",
     ja:"Eventarc は監査ログやサービスイベントを CloudEvents として Cloud Run や Workflows に配信します。監査ログを購読できるため、専用トリガーの無い事象（テーブルの読み込み、IAM ポリシーの変更など）にも反応できます。"}},

 {c:"gcloud workflows deploy order-flow --source=workflow.yaml --location=asia-northeast1\ngcloud workflows run order-flow --data='{\"orderId\":128}'", lv:3, p:"Workflows",
  t:{en:"Orchestrate several services in order",ja:"複数サービスを順序立てて実行する"},
  d:{en:"Workflows runs a YAML state machine that calls APIs, branches, retries and waits — with no server and no framework. It suits a multi-step process where the glue logic would otherwise live in a function that only exists to call three other things.",
     ja:"Workflows は YAML のステートマシンを実行し、API 呼び出し・分岐・再試行・待機を行います。サーバーもフレームワークも不要です。他の 3 つを呼ぶためだけの関数に接着処理を書くような、多段プロセスに向きます。"}}
]},

{id:"gcp-containers", en:"Containers, GKE & CI/CD", ja:"コンテナ・GKE・CI/CD", sen:"Registry, builds, clusters, deployment pipelines", sja:"レジストリ・ビルド・クラスタ・配信パイプライン",
 items:[
 {c:"gcloud artifacts repositories create app --repository-format=docker --location=asia-northeast1\ngcloud auth configure-docker asia-northeast1-docker.pkg.dev", lv:1, p:"Artifact Registry",
  t:{en:"Create a private image registry",ja:"プライベートなイメージ置き場を作る"},
  d:{en:"Artifact Registry replaces Container Registry and handles Docker, Maven, npm and more, with per-repository IAM. The configure-docker step writes a credential helper so plain docker push authenticates as you.",
     ja:"Artifact Registry は Container Registry の後継で、Docker・Maven・npm などをリポジトリ単位の IAM 付きで扱えます。configure-docker は認証ヘルパーを設定し、通常の docker push で認証が通るようにします。"}},

 {c:"gcloud builds submit --tag asia-northeast1-docker.pkg.dev/acme-prod-4821/app/api:v3", lv:1, p:"Cloud Build",
  t:{en:"Build an image without a local Docker",ja:"ローカルの Docker なしでイメージを作る"},
  d:{en:"Uploads the directory, builds on Google's infrastructure and pushes the result. Useful on a laptop that cannot build for the target architecture, and it is the same engine CI triggers use, so local and CI builds match.",
     ja:"ディレクトリをアップロードし、Google 側でビルドして push します。対象アーキテクチャ向けにビルドできない環境で有用で、CI トリガーと同じエンジンのため、手元と CI の結果が一致します。"},
  f:[{k:"--config=cloudbuild.yaml",en:"Multi-step pipeline instead of a single build.",ja:"単純ビルドでなく多段パイプラインを実行。"}]},

 {c:"gcloud builds triggers create github --name=deploy-main \\\n  --repo-owner=acme --repo-name=app --branch-pattern='^main$' \\\n  --build-config=cloudbuild.yaml", lv:2, p:"CI",
  t:{en:"Build and deploy on every merge to main",ja:"main へのマージごとにビルドとデプロイ"},
  d:{en:"The trigger watches the GitHub repository and runs your pipeline on matching pushes or pull requests. Pairing this with the Workload Identity setup from the IAM section means no service account key ever touches GitHub.",
     ja:"トリガーは GitHub リポジトリを監視し、条件に合う push や PR でパイプラインを実行します。IAM セクションの Workload Identity 連携と組み合わせれば、サービスアカウント鍵を GitHub に置く必要がなくなります。"}},

 {c:"gcloud container clusters create-auto prod-cluster --region=asia-northeast1\ngcloud container clusters get-credentials prod-cluster --region=asia-northeast1", lv:2, p:"GKE",
  t:{en:"Create a cluster and point kubectl at it",ja:"クラスタを作り kubectl を向ける"},
  d:{en:"Autopilot manages the nodes and you pay for the pods you actually request, which removes most capacity guesswork. get-credentials writes the kubeconfig entry, so every kubectl command afterwards talks to this cluster.",
     ja:"Autopilot はノードを Google が管理し、実際に要求した Pod 分だけ課金されるため、容量見積もりの手間がほぼ消えます。get-credentials は kubeconfig を書き込み、以後の kubectl はこのクラスタを操作します。"},
  n:{en:"A regional cluster spreads the control plane across zones. Zonal is cheaper and less available.",ja:"リージョナルはコントロールプレーンを複数ゾーンに配置します。ゾーナルは安価ですが可用性が下がります。"}},

 {c:"gcloud container node-pools create gpu-pool --cluster=prod-cluster \\\n  --region=asia-northeast1 --machine-type=n1-standard-4 \\\n  --accelerator=type=nvidia-tesla-t4,count=1 --num-nodes=1 --spot", lv:3, p:"GKE",
  t:{en:"Add specialised nodes to a standard cluster",ja:"標準クラスタに専用ノードを足す"},
  d:{en:"Node pools group machines of one shape, so GPU, high-memory or spot workloads can sit beside ordinary ones and be scheduled onto the right hardware with taints and node selectors.",
     ja:"ノードプールは同一構成のマシン群です。GPU・大容量メモリ・Spot のワークロードを通常のものと併存させ、taint とノードセレクタで適切なハードウェアに割り当てられます。"}},

 {c:"gcloud container clusters update prod-cluster --region=asia-northeast1 \\\n  --workload-pool=acme-prod-4821.svc.id.goog", lv:3, p:"GKE",
  t:{en:"Let pods use Google IAM identities",ja:"Pod に Google の IAM ID を使わせる"},
  d:{en:"Workload Identity maps a Kubernetes service account to a Google one, so a pod calls Google APIs with proper IAM and no key file mounted as a secret. This is the recommended way and removes the most common cluster credential leak.",
     ja:"Workload Identity は Kubernetes のサービスアカウントを Google のものに対応づけ、鍵ファイルを Secret としてマウントせずに IAM で Google API を呼べるようにします。推奨方式であり、クラスタで最も多い資格情報漏洩の経路を塞ぎます。"}},

 {c:"gcloud deploy releases create rel-$(date +%s) \\\n  --delivery-pipeline=app-pipeline --region=asia-northeast1 \\\n  --images=api=asia-northeast1-docker.pkg.dev/acme-prod-4821/app/api:v3", lv:3, p:"Cloud Deploy",
  t:{en:"Promote one build through environments",ja:"同じビルドを環境間で昇格させる"},
  d:{en:"Cloud Deploy moves a single immutable release through dev, staging and prod with approvals and one-command rollback. The value is that production runs the artefact staging approved — not a rebuild that happens to use the same tag.",
     ja:"Cloud Deploy は不変のリリース 1 つを dev・staging・prod へ、承認と 1 コマンドのロールバック付きで進めます。本番が動かすのは staging で承認された成果物そのものであり、同じタグで再ビルドしたものではない点に価値があります。"}}
]},

{id:"gcp-data", en:"Data & analytics", ja:"データと分析", sen:"BigQuery, Cloud SQL, Firestore, pipelines", sja:"BigQuery・Cloud SQL・Firestore・パイプライン",
 items:[
 {c:"bq query --use_legacy_sql=false \\\n  'SELECT date, SUM(amount) AS total FROM `acme-prod-4821.sales.orders` WHERE date > \"2026-01-01\" GROUP BY date ORDER BY date'", lv:1, p:"BigQuery",
  t:{en:"Query a warehouse from the shell",ja:"シェルからデータウェアハウスを問い合わせる"},
  d:{en:"BigQuery charges by bytes scanned, so SELECT * on a wide table is the expensive habit to break — name your columns and filter on the partition key. Always pass --use_legacy_sql=false; legacy SQL is a different dialect nobody should start with.",
     ja:"BigQuery はスキャンしたバイト数で課金されるため、広いテーブルへの SELECT * は真っ先にやめるべき習慣です。列を明示し、パーティションキーで絞ってください。--use_legacy_sql=false は常に付けます。レガシー SQL は別方言で、今から学ぶものではありません。"},
  f:[{k:"--dry_run",en:"Estimate the bytes a query will scan, for free.",ja:"スキャン量を無料で見積もる。"},
     {k:"--destination_table",en:"Write results to a table instead of the screen.",ja:"結果を画面でなくテーブルへ書き出す。"},
     {k:"--max_rows",en:"Limit the rows printed.",ja:"表示行数を制限。"}]},

 {c:"bq mk --dataset --location=asia-northeast1 acme-prod-4821:sales\nbq load --source_format=CSV --autodetect sales.orders ./orders.csv", lv:1, p:"BigQuery",
  t:{en:"Create a dataset and load a file",ja:"データセットを作りファイルを読み込む"},
  d:{en:"A dataset's location is fixed at creation and queries cannot join across regions, so decide it deliberately. Autodetect infers the schema, which is fine for exploration and a liability in a pipeline — pin the schema once the shape is known.",
     ja:"データセットの所在は作成時に固定され、リージョンをまたぐ結合はできないため、意識して選んでください。autodetect はスキーマを推測します。探索には便利ですが本番パイプラインでは危険で、形が決まったらスキーマを固定します。"}},

 {c:"bq mk --table --time_partitioning_field=created_at --time_partitioning_type=DAY \\\n  --clustering_fields=customer_id sales.events schema.json", lv:3, p:"BigQuery",
  t:{en:"Partition and cluster before the table gets big",ja:"大きくなる前に分割と並べ替えを決める"},
  d:{en:"Partitioning lets a query read one day instead of five years; clustering sorts within the partition so a filter on the clustered column skips most blocks. Together they are usually the difference between a query costing cents and costing pounds.",
     ja:"パーティション分割により、5 年分でなく 1 日分だけを読めます。クラスタリングはパーティション内を並べ替え、その列での絞り込みで大半のブロックを飛ばせます。両者の有無が、クエリ費用の桁を分けます。"}},

 {c:"gcloud sql instances create app-db --database-version=POSTGRES_16 \\\n  --tier=db-custom-2-7680 --region=asia-northeast1 \\\n  --availability-type=REGIONAL --backup-start-time=18:00", lv:2, p:"Cloud SQL",
  t:{en:"Provision a managed database",ja:"マネージドデータベースを用意する"},
  d:{en:"REGIONAL availability keeps a synchronous standby in another zone and fails over automatically; ZONAL does not, and the difference only becomes visible during an outage. Backups and point-in-time recovery must be switched on deliberately.",
     ja:"REGIONAL は別ゾーンに同期スタンバイを持ち自動フェイルオーバーします。ZONAL にはそれがなく、違いは障害時にしか表れません。バックアップとポイントインタイムリカバリは明示的に有効化が必要です。"}},

 {c:"gcloud sql connect app-db --user=postgres\ncloud-sql-proxy acme-prod-4821:asia-northeast1:app-db --port 5432", lv:2, p:"Cloud SQL",
  t:{en:"Connect without opening the database to the world",ja:"DB を外部公開せずに接続する"},
  d:{en:"The Auth Proxy authenticates with IAM and tunnels a local port to the instance, so the database needs no public IP and no allowlist of home broadband addresses. Run it beside your app locally and point the connection string at localhost.",
     ja:"Auth Proxy は IAM で認証し、ローカルポートをインスタンスへトンネルします。データベースにパブリック IP も自宅回線の許可リストも不要です。ローカルではアプリの横で動かし、接続先を localhost にします。"}},

 {c:"gcloud sql backups create --instance=app-db\ngcloud sql instances clone app-db app-db-restore --point-in-time=2026-09-24T02:30:00Z", lv:3, p:"Cloud SQL",
  t:{en:"Recover to the moment before the mistake",ja:"事故の直前の時点に復旧する"},
  d:{en:"Point-in-time recovery clones the instance as it stood at a timestamp, using backups plus write-ahead logs. Restoring into a new instance rather than over the original means you can compare the two before cutting over.",
     ja:"ポイントインタイムリカバリは、バックアップと WAL を使って指定時刻の状態でインスタンスを複製します。元のインスタンスに上書きせず新規に復元すれば、切り替え前に両者を比較できます。"}},

 {c:"gcloud firestore databases create --location=asia-northeast1 --type=firestore-native\ngcloud firestore export gs://acme-app-backups/$(date +%F)", lv:2, p:"Firestore",
  t:{en:"A document database with offline sync",ja:"オフライン同期付きのドキュメント DB"},
  d:{en:"Firestore suits app state and user-facing data with real-time listeners and mobile SDKs. Exports are manual or scheduled, not automatic — a database with no export schedule has no backup.",
     ja:"Firestore はリアルタイムリスナーとモバイル SDK を備え、アプリの状態やユーザー向けデータに向きます。エクスポートは手動かスケジュール実行で、自動ではありません。スケジュールの無いデータベースにはバックアップが無いのと同じです。"}},

 {c:"gcloud dataflow flex-template run daily-etl \\\n  --template-file-gcs-location=gs://acme-templates/etl.json \\\n  --region=asia-northeast1 --parameters=inputDate=2026-09-24", lv:3, p:"Dataflow",
  t:{en:"Run a managed data pipeline",ja:"マネージドなデータパイプラインを走らせる"},
  d:{en:"Dataflow executes Apache Beam pipelines with autoscaling workers, handling both batch and streaming with the same code. Reach for it when the transformation is too large or too continuous for a scheduled query.",
     ja:"Dataflow は Apache Beam のパイプラインをオートスケールするワーカーで実行し、同じコードでバッチとストリーミングの両方を扱います。スケジュールクエリでは重すぎる、あるいは連続的すぎる変換に使います。"}},

 {c:"bq query --use_legacy_sql=false --destination_table=sales.daily_rollup \\\n  --schedule='every 24 hours' 'SELECT ...'", lv:2, p:"BigQuery",
  t:{en:"Materialise a rollup on a schedule",ja:"集計テーブルを定期的に作る"},
  d:{en:"A scheduled query turns an expensive dashboard query into a cheap read of a small table. When a dashboard is slow and costly, the fix is almost always precomputing the aggregate rather than tuning the query.",
     ja:"スケジュールクエリは、高価なダッシュボード用クエリを小さなテーブルへの安価な読み取りに変えます。ダッシュボードが遅く高い場合、解決策はクエリ調整よりも集計の事前計算であることがほとんどです。"}}
]},

{id:"gcp-ops", en:"Logging, monitoring & ops", ja:"ログ・監視・運用", sen:"Find out what happened and get told next time", sja:"何が起きたかを知り、次は通知を受ける",
 items:[
 {c:"gcloud logging read 'resource.type=\"cloud_run_revision\" AND severity>=ERROR' \\\n  --limit=50 --freshness=1h --format=\"table(timestamp,textPayload)\"", lv:2, p:"Cloud Logging",
  t:{en:"Search logs from the terminal",ja:"ターミナルからログを検索する"},
  d:{en:"The same query language as the console, with resource.type, severity and any structured field available. Writing logs as JSON rather than plain strings is what makes fields like jsonPayload.userId queryable later.",
     ja:"コンソールと同じクエリ言語で、resource.type・severity・任意の構造化フィールドを使えます。ログを文字列でなく JSON で出力しておくと、後から jsonPayload.userId のようなフィールドで検索できます。"},
  f:[{k:"--freshness",en:"Only entries newer than this.",ja:"この期間内のログのみ。"},
     {k:"--project",en:"Read another project's logs.",ja:"別プロジェクトのログを読む。"}]},

 {c:"gcloud logging sinks create audit-archive \\\n  storage.googleapis.com/projects/acme-prod-4821/buckets/acme-audit-logs \\\n  --log-filter='logName:\"cloudaudit.googleapis.com\"'", lv:3, p:"Cloud Logging",
  t:{en:"Route logs somewhere they survive",ja:"ログを長期保存先へ流す"},
  d:{en:"Logs expire from the default bucket after 30 days. A sink copies matching entries to Cloud Storage for cheap archive or to BigQuery for analysis — set one up before you need the entry that has already expired.",
     ja:"既定のログバケットでは 30 日で期限切れになります。シンクは条件に合うログを Cloud Storage（安価な長期保存）や BigQuery（分析）へ複製します。期限切れ後に必要になる前に設定してください。"},
  n:{en:"Grant the sink's writer identity permission on the destination, or it silently drops entries.",ja:"シンクの書き込み ID に宛先の権限を付与しないと、静かに欠落します。"}},

 {c:"gcloud monitoring dashboards create --config-from-file=dashboard.json\ngcloud monitoring dashboards list", lv:3, p:"Cloud Monitoring",
  t:{en:"Keep dashboards in version control",ja:"ダッシュボードをバージョン管理する"},
  d:{en:"Dashboards export as JSON, so the one somebody built by clicking can be committed, reviewed and recreated in another project. The same applies to alert policies, which belong in the repository next to the service they watch.",
     ja:"ダッシュボードは JSON で書き出せるため、画面で組んだものをコミットしてレビューし、別プロジェクトで再作成できます。アラートポリシーも同様で、監視対象のサービスと同じリポジトリに置くべきです。"}},

 {c:"gcloud alpha monitoring policies create --policy-from-file=alert-5xx.yaml\ngcloud alpha monitoring channels list", lv:3, p:"alerting",
  t:{en:"Get paged when the error rate climbs",ja:"エラー率の上昇で呼び出しを受ける"},
  d:{en:"An alert policy joins a metric condition to notification channels — email, Slack, PagerDuty. Alert on symptoms users feel, such as error ratio and latency, rather than on CPU, which rises for many harmless reasons.",
     ja:"アラートポリシーは指標条件と通知チャネル（メール・Slack・PagerDuty）を結びつけます。CPU は無害な理由でも上がるため、エラー率やレイテンシなどユーザーが感じる症状で通知してください。"},
  n:{en:"Monitoring commands still live under alpha/beta in places. Check the track for your CLI version.",ja:"監視系は一部が alpha/beta のままです。CLI のバージョンでトラックを確認してください。"}},

 {c:"gcloud monitoring uptime create app-check \\\n  --resource-type=uptime-url --resource-labels=host=app.example.com \\\n  --period=5 --timeout=10", lv:2, p:"uptime",
  t:{en:"Check from outside your own network",ja:"自分のネットワークの外から監視する"},
  d:{en:"Uptime checks probe a public URL from several regions, so they catch the DNS, certificate and load balancer failures that internal metrics look perfectly healthy through.",
     ja:"稼働監視は複数リージョンから公開 URL を叩くため、内部指標では正常に見える DNS・証明書・ロードバランサの障害を検知できます。"}},

 {c:"gcloud beta run services describe api --region=asia-northeast1\ngcloud run revisions list --service=api --region=asia-northeast1", lv:1, p:"triage",
  t:{en:"Ask what is actually deployed",ja:"実際に何が動いているかを確認する"},
  d:{en:"Half of incident response is establishing which revision, image digest and environment variables are live right now. describe prints all of it, and the revision list shows what changed and when.",
     ja:"障害対応の半分は、いまどのリビジョン・イメージダイジェスト・環境変数が動いているかの確定です。describe がそれらを表示し、リビジョン一覧で変更の内容と時刻が分かります。"}},

 {c:"gcloud logging read 'protoPayload.methodName:\"SetIamPolicy\"' --limit=20 --freshness=7d", lv:3, p:"audit",
  t:{en:"Find out who changed permissions",ja:"誰が権限を変更したかを調べる"},
  d:{en:"Admin activity audit logs are on by default and cannot be disabled, so every IAM change, resource creation and deletion is recorded with the caller's identity. This is the first query to run when something exists that nobody admits to creating.",
     ja:"管理アクティビティ監査ログは既定で有効かつ無効化できず、IAM の変更・リソースの作成と削除がすべて呼び出し元の ID 付きで記録されます。誰も作った覚えのないものが存在するとき、最初に投げるクエリです。"}}
]},

{id:"gcp-iac", en:"Infrastructure as code", ja:"コードとしてのインフラ", sen:"Terraform, config export, reproducible environments", sja:"Terraform・構成の書き出し・再現可能な環境",
 items:[
 {c:"terraform init\nterraform plan -out=tfplan\nterraform apply tfplan", lv:2, p:"Terraform",
  t:{en:"The standard way to manage Google Cloud",ja:"Google Cloud 管理の標準手段"},
  d:{en:"Terraform's Google provider covers nearly every service, and applying a saved plan guarantees you deploy exactly what you reviewed. Console clicks are for exploring; anything that must exist again next quarter belongs in code.",
     ja:"Terraform の Google プロバイダはほぼ全サービスを網羅し、保存したプランを適用すればレビューした内容がそのまま適用されます。コンソール操作は探索用で、来期も必要なものはコードに書くべきです。"},
  n:{en:"Keep state in a GCS bucket with versioning, never on a laptop.",ja:"state はバージョニング付き GCS バケットに置き、手元に残さないでください。"}},

 {c:"gcloud beta resource-config bulk-export \\\n  --project=acme-prod-4821 --resource-format=terraform --path=./exported", lv:3, p:"migration",
  t:{en:"Turn existing resources into Terraform",ja:"既存リソースを Terraform 化する"},
  d:{en:"Exports what is already running as configuration files, which is how a project built by clicking becomes a project managed as code. Treat the output as a first draft — it captures current state, not intent.",
     ja:"稼働中のリソースを構成ファイルとして書き出します。画面操作で作られたプロジェクトをコード管理へ移行する方法です。出力は下書きとして扱ってください。現在の状態は表しますが、意図までは表しません。"}},

 {c:"gcloud infra-manager deployments apply projects/acme-prod-4821/locations/asia-northeast1/deployments/network \\\n  --service-account=infra@acme-prod-4821.iam.gserviceaccount.com \\\n  --local-source=./terraform", lv:3, p:"Infra Manager",
  t:{en:"Run Terraform as a managed service",ja:"Terraform をマネージドで実行する"},
  d:{en:"Infrastructure Manager executes your Terraform inside Google Cloud with state handled for you and IAM controlling who can apply. It removes the shared-state and credential problems of running Terraform from laptops.",
     ja:"Infrastructure Manager は Terraform を Google Cloud 側で実行し、state を自動管理し、適用権限を IAM で制御します。手元から実行する際の state 共有と資格情報の問題を解消できます。"}},

 {c:"gcloud asset export --project=acme-prod-4821 \\\n  --content-type=resource --output-path=gs://acme-audit-logs/assets.json", lv:3, p:"Asset Inventory",
  t:{en:"Take an inventory of everything that exists",ja:"存在するものすべてを棚卸しする"},
  d:{en:"Asset Inventory snapshots every resource and IAM policy across a project, folder or organisation. It answers 'what do we actually run' and, exported on a schedule, shows exactly what changed between two dates.",
     ja:"Asset Inventory はプロジェクト・フォルダ・組織のリソースと IAM ポリシーを丸ごと記録します。「実際に何が動いているか」に答えられ、定期的に書き出せば 2 時点間の差分も分かります。"}}
]},

{id:"gcp-ai", en:"AI & machine learning", ja:"AI と機械学習", sen:"Vertex AI, Gemini, prebuilt APIs", sja:"Vertex AI・Gemini・既製 API",
 items:[
 {c:"gcloud services enable aiplatform.googleapis.com\ngcloud ai models list --region=asia-northeast1", lv:1, p:"Vertex AI",
  t:{en:"Turn Vertex AI on",ja:"Vertex AI を有効にする"},
  d:{en:"Vertex AI is the umbrella for training, hosting, tuning and the Gemini models. Almost everything under it is regional, so the region you pick decides both latency and which models are available to you.",
     ja:"Vertex AI は学習・ホスティング・チューニング・Gemini モデルを束ねる基盤です。大半がリージョン単位のため、選ぶリージョンがレイテンシと利用可能なモデルの両方を決めます。"}},

 {c:"curl -X POST -H \"Authorization: Bearer $(gcloud auth print-access-token)\" \\\n  -H \"Content-Type: application/json\" \\\n  \"https://asia-northeast1-aiplatform.googleapis.com/v1/projects/acme-prod-4821/locations/asia-northeast1/publishers/google/models/gemini-2.0-flash:generateContent\" \\\n  -d '{\"contents\":[{\"role\":\"user\",\"parts\":[{\"text\":\"Summarise this ticket\"}]}]}'", lv:2, p:"Gemini",
  t:{en:"Call a Gemini model from the shell",ja:"シェルから Gemini モデルを呼ぶ"},
  d:{en:"Vertex authenticates with your normal Google Cloud identity, so no separate API key is involved and the call is billed and audited with everything else. Model names change as new versions ship — list the publisher models rather than hard-coding one forever.",
     ja:"Vertex は通常の Google Cloud の ID で認証するため、別途 API キーは不要で、課金も監査も他と同じ経路になります。モデル名は新版の登場で変わるため、固定せず publisher のモデル一覧から選んでください。"}},

 {c:"gcloud ai custom-jobs create --region=asia-northeast1 --display-name=train-v3 \\\n  --worker-pool-spec=machine-type=n1-standard-8,replica-count=1,container-image-uri=asia-northeast1-docker.pkg.dev/acme-prod-4821/app/trainer:v3", lv:3, p:"training",
  t:{en:"Train on managed hardware",ja:"マネージドな計算資源で学習する"},
  d:{en:"A custom job runs your container on hardware you specify, including GPUs and TPUs, and shuts down when training finishes so you stop paying. Point the job at Cloud Storage for both input data and checkpoints.",
     ja:"カスタムジョブは指定したハードウェア（GPU・TPU を含む）でコンテナを実行し、学習終了とともに停止して課金も止まります。入力データとチェックポイントは Cloud Storage を指定します。"}},

 {c:"gcloud ai endpoints create --region=asia-northeast1 --display-name=classifier\ngcloud ai endpoints deploy-model ENDPOINT_ID --region=asia-northeast1 \\\n  --model=MODEL_ID --traffic-split=0=100 --machine-type=n1-standard-2", lv:3, p:"serving",
  t:{en:"Serve a model behind an endpoint",ja:"モデルをエンドポイントで提供する"},
  d:{en:"An endpoint can host several model versions and split traffic between them, so a new model gets 10 percent before it gets all of it. The machine type is provisioned continuously — an idle endpoint still bills.",
     ja:"エンドポイントは複数のモデルバージョンをホストし、トラフィックを分割できます。新モデルにまず 10% を流してから全量に移せます。マシンは常時確保されるため、アイドルでも課金されます。"}},

 {c:"gcloud ml vision detect-text gs://acme-app-uploads/receipt.jpg\ngcloud ml speech recognize gs://acme-app-uploads/call.flac --language-code=ja-JP", lv:2, p:"prebuilt APIs",
  t:{en:"Use a trained model without training one",ja:"学習せずに学習済みモデルを使う"},
  d:{en:"Vision, Speech-to-Text, Translation and Document AI solve common problems with no model work at all. Try these before building anything custom — an off-the-shelf API that is good enough today beats a training pipeline you must maintain.",
     ja:"Vision・Speech-to-Text・Translation・Document AI は、モデル開発なしで一般的な課題を解きます。独自構築の前にまず試してください。今日十分に使える既製 API は、保守が必要な学習パイプラインに勝ります。"}},

 {c:"gcloud storage cp ./docs/*.pdf gs://acme-rag-corpus/\ngcloud ai indexes create --region=asia-northeast1 --display-name=docs-index \\\n  --metadata-file=index-config.json", lv:3, p:"Vector Search",
  t:{en:"Build the retrieval half of a RAG system",ja:"RAG の検索側を構築する"},
  d:{en:"Vector Search indexes embeddings so a query can find the passages nearest in meaning, which is what grounds a model's answers in your own documents. The index is the expensive, slow-changing part; the generation call in front of it is cheap.",
     ja:"Vector Search は埋め込みを索引化し、意味的に近い文章を検索できるようにします。モデルの回答を自社文書に基づかせる仕組みです。高コストで更新の遅い部分が索引で、その前段の生成呼び出しは安価です。"}}
]},

{id:"gcp-hybrid", en:"Migration & hybrid", ja:"移行とハイブリッド", sen:"Bringing existing systems in, and connecting to what stays", sja:"既存システムの取り込みと、残す資産との接続",
 items:[
 {c:"gcloud compute images import imported-vm --source-file=gs://acme-migrate/server.vmdk --os=debian-12", lv:3, p:"migration",
  t:{en:"Import an existing virtual machine",ja:"既存の仮想マシンを取り込む"},
  d:{en:"Import converts a VMDK or VHD into a Compute Engine image, installing the guest environment so the VM behaves like a native one. It suits a lift-and-shift of an appliance nobody can rebuild from source.",
     ja:"インポートは VMDK や VHD を Compute Engine のイメージに変換し、ゲスト環境を導入してネイティブ同様に動くようにします。ソースから作り直せないアプライアンスの単純移行に向きます。"}},

 {c:"gcloud compute vpn-gateways create hq-gw --network=prod-vpc --region=asia-northeast1\ngcloud compute vpn-tunnels create hq-tunnel --peer-address=203.0.113.10 \\\n  --shared-secret=... --region=asia-northeast1 --vpn-gateway=hq-gw --router=nat-router", lv:3, p:"VPN",
  t:{en:"Connect an office or data centre",ja:"拠点やデータセンターと接続する"},
  d:{en:"HA VPN builds an encrypted tunnel over the public internet with a 99.99 percent SLA when you run two interfaces. Dedicated Interconnect is the higher-bandwidth, lower-latency alternative when a VPN's throughput becomes the constraint.",
     ja:"HA VPN はインターネット上に暗号化トンネルを張り、2 インターフェース構成で 99.99% の SLA が得られます。VPN の帯域が制約になる場合は、より広帯域・低遅延の Dedicated Interconnect が選択肢になります。"}},

 {c:"gcloud transfer jobs create s3://legacy-bucket gs://acme-app-assets \\\n  --source-creds-file=aws-creds.json --schedule-repeats-every=24h", lv:3, p:"Storage Transfer",
  t:{en:"Move data in from another cloud",ja:"他クラウドからデータを移す"},
  d:{en:"Storage Transfer Service copies from S3, Azure or any HTTP list, in the background and at scale, with scheduling and retries. It beats a script on a VM for anything above a few gigabytes because it handles resumption itself.",
     ja:"Storage Transfer Service は S3・Azure・任意の HTTP リストから、スケジュールと再試行付きで大規模にバックグラウンド転送します。再開処理を自前で持つため、数 GB を超えるものは VM 上のスクリプトより確実です。"}},

 {c:"gcloud database-migration migration-jobs create pg-to-cloudsql \\\n  --region=asia-northeast1 --type=CONTINUOUS \\\n  --source=onprem-pg --destination=app-db", lv:3, p:"DMS",
  t:{en:"Migrate a live database with little downtime",ja:"稼働中の DB を短い停止時間で移行"},
  d:{en:"A continuous migration job replicates ongoing changes after the initial dump, so the cut-over is a brief pause rather than a maintenance window. Test the promotion on a copy first — promotion is one-way.",
     ja:"継続移行ジョブは初回ダンプ後も変更を複製し続けるため、切り替えは長時間の停止ではなく短い一時停止で済みます。昇格は一方向なので、まず複製環境で手順を検証してください。"}}
]}
];

const SHEET_GCP = [
 {s:{en:"PERMISSION_DENIED on a new project",ja:"新規プロジェクトで PERMISSION_DENIED"}, c:"gcloud services enable <api>", w:{en:"Nine times out of ten the API was never enabled.",ja:"多くの場合、単に API が未有効なだけ。"}},
 {s:{en:"Applied a change to the wrong project",ja:"別プロジェクトに適用してしまった"}, c:"gcloud config configurations list", w:{en:"Check the active configuration before anything destructive.",ja:"破壊的操作の前に有効な構成を確認。"}},
 {s:{en:"Code works in prod, fails locally",ja:"本番では動くがローカルで失敗"}, c:"gcloud auth application-default login", w:{en:"No ADC on your machine; production had an attached service account.",ja:"手元に ADC が無い。本番はサービスアカウント割当済み。"}},
 {s:{en:"Unexpected bill",ja:"想定外の請求"}, c:"gcloud recommender recommendations list", w:{en:"Usually idle VMs, unattached disks or reserved IPs.",ja:"多くは遊休 VM・未接続ディスク・予約 IP。"}},
 {s:{en:"Is this service account allowed to?",ja:"このサービスアカウントは実行可能？"}, c:"--impersonate-service-account=…", w:{en:"Run the command as it, instead of guessing at roles.",ja:"ロールを推測せず、その ID で実行して確かめる。"}},
 {s:{en:"VM cannot reach the internet",ja:"VM から外部に出られない"}, c:"gcloud compute routers nats create …", w:{en:"No external IP means no egress until Cloud NAT exists.",ja:"外部 IP が無い場合、Cloud NAT が無いと送信不可。"}},
 {s:{en:"Who deleted that resource?",ja:"誰がそのリソースを消した？"}, c:"gcloud logging read 'protoPayload…'", w:{en:"Admin activity audit logs are always on.",ja:"管理アクティビティ監査ログは常時有効。"}},
 {s:{en:"BigQuery query cost a fortune",ja:"BigQuery のクエリが高額"}, c:"bq query --dry_run", w:{en:"Estimate bytes scanned first; partition and name your columns.",ja:"先にスキャン量を見積もり、分割と列指定を。"}},
 {s:{en:"Deploy broke production",ja:"デプロイで本番が壊れた"}, c:"gcloud run services update-traffic api --to-revisions=PREV=100", w:{en:"Revisions are immutable; shift traffic back instantly.",ja:"リビジョンは不変。即座に traffic を戻せる。"}},
 {s:{en:"Lost logs older than 30 days",ja:"30 日より前のログが無い"}, c:"gcloud logging sinks create …", w:{en:"Default retention is 30 days. Sink to GCS or BigQuery.",ja:"既定保持は 30 日。GCS や BigQuery へシンクを。"}}
];
