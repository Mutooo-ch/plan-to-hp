# ロゴと事例のデータ。ここだけ直せば、ロゴの並び・カルーセル・事例ページがすべて変わる。
# logos: (会社名, 画像ファイル名 or None)  掲載許可のあるものだけ。画像は img/ に置く
# cases: slug=URL, sample=True は「見本」。公開用の書き出しでは自動で外れる
IG="https://www.instagram.com/reel/"
def sample(n): return dict(slug=f"sample-{n}",sample=True,name=f"【企業名{n}】",title="【課題】を、【取り組み】で解決",tag="【業種】",img=None,icon="building-2",
  summary="【事例の要約を1〜2文で】",facts=[("企業名",f"【企業名{n}】"),("業種・規模","【業種／従業員数】"),("支援内容","【支援した内容】"),("期間","【開始時期〜】")],
  secs=[("課題","【支援の前に困っていたこと】"),("取り組み","【私たちが行ったこと】"),("成果","【変わったこと。数字は集計時点も書く】")],quote="【お客さまの声】")
SL=[(f"ロゴ{i}",None) for i in range(1,8)]
def pr(slug,name,title,tag,img,date,url,summary,facts,secs): return dict(slug=slug,name=name,title=title,tag=tag,img=img,date=date,link=(IG+url+"/","Instagramで投稿を見る"),summary=summary,facts=[("紹介先",name)]+facts+[("媒体","とうぷら Instagram（リール）"),("掲載",date)],secs=secs)
D={
"hr":dict(logos=SL,logo_sample=True,cases=[sample(i) for i in range(1,6)]),
"ai":dict(logos=SL,logo_sample=True,cases=[dict(slug="toupla",name="とうぷら（自社事例）",title="SNS投稿づくりを、OKを返すだけの流れに",tag="自社メディア",img=None,icon="calendar-check",
   summary="自社のおでかけメディア「とうぷら」で、素材を入れて確認するだけで投稿まで進む仕組みをつくりました。",
   facts=[("対象","おでかけメディア「とうぷら」"),("業種","メディア運営"),("取り組み","SNS運用の自動化")],
   secs=[("課題","企画、画像や動画の制作、文章づくり、投稿と、1本を出すまでの作業が多く、続けるほど手が足りなくなっていました。"),("取り組み","普段使っているチャットに素材を入れると、AIが投稿の案をつくります。人は内容を確かめ、直したい所を伝えるか、OKを返します。"),("変わったこと","素材を入れてOKを返すと、投稿まで進むようになりました。人が見て決める所は残し、くり返しの作業を仕組みに任せています。")]),*[sample(i) for i in range(2,6)]]),
"marketing":dict(logos=SL,logo_sample=True,cases=[dict(slug="toupla",name="とうぷら（自社事例）",title="おでかけメディアを、企画から発信まで自社で運営",tag="自社メディア",img="photo.jpg",wide=True,
   summary="コンセプトづくりから日々の発信までを自分たちで行い、Instagramのフォロワーは20,000を超えました。",
   facts=[("対象","おでかけメディア「とうぷら」"),("業種","メディア運営"),("取り組み","コンセプト設計、SNS運用、サイト運営")],
   secs=[("めざしたこと","東京でおでかけ先を探す人に、行き先選びのコンシェルジュのような存在になること。"),("取り組み","「あなたのおでかけにコンシェルジュを」をコンセプトに決め、Instagram・TikTok・YouTube・Webサイトで発信を続けています。"),("結果","Instagramのフォロワーは20,000以上、TikTokの再生は100万以上になりました。ここで試したやり方を、企業のご支援に活かしています。")]),*[sample(i) for i in range(2,6)]]),
"media":dict(logos=[],cases=[]),  # 掲載許可とPR表記を確認できた事例から pr(...) で追加する
}
