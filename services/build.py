# 4サービスのサイトを書き出す。  python3 build.py → draft/（見本入り）  --publish → dist/（見本なし）
import os,re,shutil,sys
from data import *
from cases import D
S="img/"
def png(f): b=open(f,"rb").read(24); return int.from_bytes(b[16:20],"big"),int.from_bytes(b[20:24],"big")
DRAFT="--publish" not in sys.argv; OUT="draft" if DRAFT else "dist"
Q=chr(34)
# 最初の画面で回る言葉
WH={"hr":["戦略設計","人事制度","採用実務","組織づくり","内製化"],"ai":["業務の整理","くり返し作業","投稿づくり","返信と連絡","仕組み化"],"marketing":["戦略","業務の改善","SNS・note","サイト制作","CRM"],"media":["グルメ","イベント","週末トリップ","新しい店","デート"]}
BD={"hr":[("支援実績","40","社以上"),("業界を問わず","15","領域以上"),("経営から実務まで","一気通貫","で支援")],"ai":[("自社メディアで","実践中","のやり方"),("一部の業務から","小さく","試せる"),("実際の使い方に","合わせて","調整")],"marketing":[("戦略から","実行まで","現場に入る"),("1つの施策から","小さく","始められる"),("自社メディア","20,000","フォロワー以上")],"media":[("Instagram","20,000","フォロワー以上"),("TikTok","100","万再生以上"),("SNSとWebの","4","媒体で発信")]}
SM='<b class="badge">見本</b>'
AR=ic("arrow-right")
def thumb(c,cls="th"):
  if c.get("img"): return f'<span class="{cls}{" wide" if c.get("wide") else " tall"}"><img src="/assets/{c["img"]}" alt=""></span>'
  return f'<span class="{cls} ico">{ic(c["icon"])}</span>'
def card(c): return f'<li><a href="/case/{c["slug"]}">{thumb(c)}<span class="tag">{c["tag"]}{SM if c.get("sample") else ""}</span><strong>{c["title"]}</strong><span class="nm">{c["name"]}</span><span class="more">事例を読む{AR}</span></a></li>'
def logo_strip(l,smp,k):
  one='<ul class="lg">'+"".join(f'<li>{f"<img src=/assets/{i} alt={Q}{n}{Q}>" if i else n}</li>' for n,i in l)+'</ul>'; rep=max(1,-(-8//len(l)))
  return f'<section class="logos{" smp" if smp else ""}"><h2>{"これまでに紹介した店・イベント" if k=="media" else "ご一緒した企業"}{SM if smp else ""}</h2><div class="mq"><div class="tr" style="--n:{len(l)*rep}">{one}{one.replace("<ul ","<ul aria-hidden=true ")*(rep*2-1)}</div></div></section>'
def case_block(cs): return panel("事例","CASE",f'<div class="car rv"><ul class="cases" tabindex="0" aria-label="事例の一覧。横に動かせます">{"".join(map(card,cs))}</ul><div class="ctl"><a class="btn ln" href="/case/">事例をすべて見る</a><button type="button" class="pv" aria-label="前の事例">{ic("arrow-left")}</button><button type="button" class="nx" aria-label="次の事例">{AR}</button></div></div>',' id="case"')
def band(p,r=""): return f'<section class="band"><canvas class="fx" aria-hidden="true"></canvas><div class="wrap rv"><h2>まずは、今の課題を<span class="nb">お聞かせください</span></h2><a class="btn main mag" href="{r}#contact">相談する{AR}</a></div></section>'
for k,p in P.items():
  cases=[c for c in D[k]["cases"] if DRAFT or not c.get("sample")]; smp=D[k].get("logo_sample"); lg=D[k]["logos"] if DRAFT or not smp else []
  LS=png(f"img/logo-{k}.png"); lead=re.sub("<[^>]+>","",p["lead"])
  sib="".join(f'<li><a href="https://plan-to-{j}.com">Plan to {q["word"]}</a></li>' for j,q in P.items() if j!=k)
  fh=p.get("fh","進め方")
  nav=[("#service","サービス内容")]+([("#case","事例")] if cases else [])+[("#why","私たちの特長"),("#flow",fh),("#faq","よくあるご質問")]
  def page(main,title,desc,r=""):
    n="".join(f'<a href="{r}{h}">{t}</a>' for h,t in nav)
    return f'''<!DOCTYPE html>
<html lang="ja"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>{title}</title><meta name="description" content="{desc}"><link rel="icon" href="/assets/favicon.png">
<script>document.documentElement.className="js"</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/style.css"><style>:root{{--c:{p["c"]};--c2:{p["c2"]};--c3:{p["c3"]};--cta:{p["cta"]}}}</style></head><body data-m="{k}">
<header class="bar"><div class="top"><a class="mark" href="{r}#top"><img src="/assets/logo.png" alt="Plan to {p["word"]}" width="{LS[0]}" height="{LS[1]}" style="--w:{LS[0]}"></a><nav>{n}</nav><a class="hc" href="{r}#contact">相談する</a></div></header>
{main}
<footer><div class="wrap"><ul><li><a href="https://plan-to.com">株式会社Plan to</a></li>{sib}<li><a href="https://toupura.com/?page_id=3">プライバシーポリシー</a></li></ul><p>© Plan to, inc.</p></div></footer>
<script src="/assets/site.js"></script></body></html>'''
  n=max(len(re.sub("<[^>]+>","",x)) for x in p["claim"].split("<br>"))
  wheel="".join(f"<li>{w}</li>" for w in WH[k])
  bdg="".join(f'<li><span>{a}</span><strong>{b}</strong><span>{c}</span></li>' for a,b,c in BD[k])
  worry='<ul class="lines">'+"".join(f'<li><h3>{t.replace("<br>","")}</h3><p>{d}</p></li>' for i,t,d in p["worry"])+f'</ul><p class="solve rv">そのお悩み、<br><b>Plan to {p["word"]}</b><span class="nb">が一緒に解決します。</span></p>'
  sv=f'<ul class="bento n{len(p["sv"])}">'+"".join(f'<li class="spot rv"><i class="dr">{ic(i)}</i><h3>{t}</h3><p>{d}</p></li>' for i,t,d in p["sv"])+'</ul>'
  why='<ol class="stack">'+"".join(f'<li style="--i:{n_-1}"><div class="sc"><div><span class="no" lang="en">{n_:02}</span><h3>{t}</h3><p>{d}</p></div><i class="dr">{ic(i)}</i></div></li>' for n_,(i,t,d) in enumerate(p["why"],1))+'</ol>'
  flow=f'<ol class="flow" style="--n:{len(p["flow"])}">'+"".join(f'<li><span class="st" lang="en">{n_:02}</span><h3>{t}</h3><p>{d}</p></li>' for n_,(i,t,d) in enumerate(p["flow"],1))+'</ol>'
  faq='<div class="faq rv">'+"".join(f'<details{" open" if n_==0 else ""}><summary>{q}</summary><p>{a}</p></details>' for n_,(q,a) in enumerate(p["faq"]))+'</div>'
  ask=p.get("ask",f'導入するか決まっていなくても、<span class="nb">ご相談いただけます</span>')
  body=f'''<main id="top">
<!-- 1. 最初の画面 -->
<section class="hero"><canvas class="fx" aria-hidden="true"></canvas><div class="wrap"><div class="ht"><p class="kind">{p["title"]}</p><h1 style="--n:{n}">{p["claim"]}</h1><p class="lead">{p["lead"]}</p><div class="btns"><a class="btn main mag" href="#contact">相談する{AR}</a><a class="btn gl" href="#service">サービス内容を見る</a></div></div>
<div class="wheel" aria-hidden="true"><ul>{wheel}</ul></div><ul class="bdg">{bdg}</ul></div></section>
<!-- 2. ロゴの並び -->
{logo_strip(lg,smp,k) if lg else ""}
<!-- 3. お悩み -->
{panel("こんなお悩み、ありませんか","PROBLEM",worry)}
<!-- 4. サービス内容 -->
{panel("サービス内容","SERVICE",sv,' id="service"')}
<!-- 5. 数字（実数だけを載せる） -->
{p["extra"]}
<!-- 6. 特長 -->
{panel("私たちの3つの特長","FEATURE",why,' id="why"')}
<!-- 7. 事例 -->
{case_block(cases) if cases else ""}
<!-- 8. 流れ -->
{panel(fh,"FLOW",flow,' id="flow"')}
<!-- 9. よくある質問 -->
{panel("よくあるご質問","FAQ",faq,' id="faq"')}
<!-- 10. 問い合わせ -->
<section class="ask" id="contact"><canvas class="fx" aria-hidden="true"></canvas><div class="wrap"><div class="rv"><p class="en" lang="en">CONTACT</p><h2>{ask}</h2><p class="lead">内容を確認し、メールでご連絡します。</p></div>
<form id="f" class="rv" action="https://api.web3forms.com/submit" method="POST">
<input type="hidden" name="access_key" value="28901f38-4126-4356-a350-9feedd24b18b">
<input type="hidden" name="subject" value="【Plan to {p["word"]}】お問い合わせが届きました"><input type="hidden" name="from_name" value="Plan to {p["word"]} お問い合わせフォーム">
<input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
<label>お名前<input name="name" autocomplete="name" required></label><label>会社名（任意）<input name="company" autocomplete="organization"></label>
<label>メールアドレス<input type="email" name="email" autocomplete="email" required></label><label>ご相談内容<textarea name="message" rows="5" required></textarea></label>
<button class="btn cta">送信する{AR}</button><p id="msg" role="status"></p></form></div></section></main>'''
  R=f"{OUT}/{k}"; shutil.rmtree(R,ignore_errors=True); os.makedirs(R+"/assets")
  W=lambda n,h:open(f"{R}/{n}","w").write(h)
  W("index.html",page(body,f'Plan to {p["word"]}｜{p["title"]}',lead))
  crumb=lambda t:f'<div class="cr"><a href="/">Plan to {p["word"]}</a> › {t}</div>'
  if cases:
    os.makedirs(R+"/case")
    W("case/index.html",page(f'<main id="top" class="subp"><div class="wrap">{crumb("事例")}<h1>事例</h1><p class="lead">Plan to {p["word"]} の取り組みをご紹介します。</p><ul class="cases grid">{"".join(map(card,cases))}</ul></div></main>{band(p,"/")}',f'事例｜Plan to {p["word"]}',f'Plan to {p["word"]} の事例一覧',"/"))
    for c in cases:
      o=[x for x in cases if x is not c][:3]; L=c.get("link")
      m=f'<main id="top" class="subp"><div class="wrap">'+crumb('<a href="/case/">事例</a> › '+c["name"])+f'<article><div class="ch"><div><p class="tag">{c["tag"]}{SM if c.get("sample") else ""}</p><h1>{c["title"]}</h1><p class="lead">{c["summary"]}</p><dl>'+"".join(f"<div><dt>{a}</dt><dd>{b}</dd></div>" for a,b in c["facts"])+'</dl>'+(f'<a class="btn ln" href="{L[0]}">{L[1]}</a>' if L else "")+f'</div>{thumb(c,"bigp")}</div>'+"".join(f'<section><h2>{a}</h2><p>{b}</p></section>' for a,b in c["secs"])+(f'<blockquote>{c["quote"]}</blockquote>' if c.get("quote") else "")+'</article>'+(f'<section class="oth"><h2>ほかの事例</h2><ul class="cases grid">{"".join(map(card,o))}</ul></section>' if o else "")+f'</div></main>{band(p,"/")}'
      W(f'case/{c["slug"]}.html',page(m,f'{c["title"]}｜{c["name"]}｜Plan to {p["word"]}',c["summary"],"/"))
  F={"logo.png":f"img/logo-{k}.png","favicon.png":S+"favicon-32.png","outfit.woff2":"img/outfit-latin-700-normal.woff2"}
  if k in("media","marketing"): F["photo.jpg"]=S+"biz-toupla.jpg"
  for c in cases:
    if c.get("img") and c["img"] not in F: F[c["img"]]=S+c["img"]
  for n_,f in F.items(): shutil.copy(f,f"{R}/assets/{n_}")
  shutil.copy("style.css",R+"/assets/style.css"); shutil.copy("site.js",R+"/assets/site.js")
  print(OUT,k,"事例",len(cases),"ロゴ",len(lg))
