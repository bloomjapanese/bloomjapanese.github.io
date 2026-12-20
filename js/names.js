// Common spellings, followed by a phonetic approximation for other names.
// A learner can change the suggestion before downloading the card.
window.DaisyName = (() => {
  const names = new Map(`
aaron アーロン abigail アビゲイル adam アダム addison アディソン adrian エイドリアン ahmed アハメド aisha アイシャ alan アラン alex アレックス alexander アレクサンダー alexandra アレクサンドラ ali アリ alice アリス amanda アマンダ amelia アメリア amir アミール amy エイミー ananya アナンヤ anderson アンダーソン andrew アンドリュー andy アンディー angel エンジェル angela アンジェラ anna アンナ anne アン anthony アンソニー anya アーニャ ariana アリアナ arjun アルジュン arthur アーサー ash アッシュ ashley アシュリー aubrey オーブリー aurelie オレリー aurora オーロラ ava エイヴァ ayesha アイシャ
bailey ベイリー beatrice ベアトリス becky ベッキー bella ベラ ben ベン benjamin ベンジャミン benny ベニー blair ブレア blake ブレイク bob ボブ bobby ボビー brandon ブランドン brandy ブランディ brian ブライアン brooke ブルック brown ブラウン bruce ブルース bryan ブライアン
caitlin ケイトリン cameron キャメロン carla カーラ carlos カルロス carol キャロル caroline キャロライン carter カーター catherine キャサリン chandler チャンドラー charles チャールズ charlie チャーリー charlotte シャーロット chen チェン chester チェスター chloe クロエ chris クリス christian クリスチャン christina クリスティーナ christopher クリストファー cindy シンディ claire クレア cody コーディー connor コナー
daisy デイジー dan ダン daniel ダニエル danielle ダニエル danny ダニー dave デイブ david デイビッド davidson デイビッドソン davis デイビス dennis デニス diana ダイアナ diego ディエゴ dylan ディラン
edward エドワード elaine エレイン elena エレナ elijah イライジャ eliza イライザ elizabeth エリザベス ella エラ ellie エリー elliot エリオット emilie エミリー emily エミリー emma エマ eric エリック erika エリカ ethan イーサン eva エヴァ eve イヴ evelyn イヴリン
fatima ファティマ fatimah ファティマ felicia フェリシア felix フェリックス finn フィン fiona フィオナ frank フランク freya フレイヤ
gabriel ガブリエル garcia ガルシア garrett ギャレット gavin ギャヴィン george ジョージ giulia ジュリア grace グレース
hana ハナ hannah ハンナ harper ハーパー harry ハリー harvey ハーヴィー hazel ヘイゼル helen ヘレン henry ヘンリー hitomi ヒトミ holly ホリー huang ホアン hunter ハンター
ian イアン isaac アイザック isabel イザベル isabella イザベラ ivan イワン ivy アイビー
jack ジャック jackson ジャクソン jacob ジェイコブ jacqueline ジャクリーン jake ジェイク james ジェームズ jane ジェーン jason ジェイソン jean ジーン jeanne ジャンヌ jenn ジェン jennifer ジェニファー jenny ジェニー jess ジェス jessica ジェシカ jim ジム jin ジン joe ジョー joey ジョーイ john ジョン johnson ジョンソン jones ジョーンズ jordan ジョーダン jose ホセ joseph ジョセフ josh ジョシュ joshua ジョシュア joy ジョイ juan フアン julia ジュリア julian ジュリアン julie ジュリー juliet ジュリエット justin ジャスティン justine ジャスティーン
kai カイ kaitlyn ケイトリン kate ケイト katherine キャサリン katie ケイティー keith キース kelly ケリー ken ケン kenny ケニー kevin ケビン kim キム king キング kristen クリステン kumar クマール kyle カイル
laura ローラ leah リア lee リー leo レオ lewis ルイス li リー liam リアム lily リリー lina リナ linda リンダ lisa リサ liu リウ logan ローガン lopez ロペス louis ルイ lucas ルーカス lucy ルーシー luke ルーク luna ルナ
madeline マデリン madison マディソン maria マリア marie マリー mario マリオ mark マーク martin マーティン mary メアリー mason メイソン matilda マチルダ matt マット matthew マシュー max マックス maya マヤ megan メーガン mia ミア michael マイケル michelle ミシェル miguel ミゲル mike マイク miller ミラー milo マイロ mohammad モハマド mohammed モハメド molly モリー monica モニカ moore ムーア morgan モーガン morris モリス muhammad ムハンマド
nancy ナンシー natalie ナタリー nathan ネイサン nathaniel ナサニエル nguyen グエン nicholas ニコラス nick ニック nicki ニッキー nicole ニコール nina ニナ noah ノア nora ノラ
olga オリガ oliver オリバー olivia オリビア osamu オサム oscar オスカー owen オーウェン
park パク patel パテル patricia パトリシア patrick パトリック paul ポール peter ピーター philip フィリップ phoebe フィービー pierre ピエール priya プリヤ
quinn クイン
rachel レイチェル rahul ラフル raj ラージ raul ラウル ravi ラヴィ ray レイ rebecca レベッカ richard リチャード rick リック rob ロブ robert ロバート roger ロジャー romeo ロミオ rose ローズ ruby ルビー ryan ライアン
sam サム samantha サマンサ sammy サミー samuel サミュエル sara サラ sarah サラ scarlett スカーレット scott スコット sean ショーン shawn ショーン simon サイモン singh シン sky スカイ smith スミス sofia ソフィア sophia ソフィア sophie ソフィー stella ステラ stephen スティーブン steve スティーブ steven スティーブン susan スーザン
taylor テイラー theo テオ theodore セオドア thomas トーマス tiffany ティファニー tim ティム timothy ティモシー tina ティナ tom トム tony トニー tyler タイラー tyson タイソン

van ヴァン vanessa ヴァネッサ vicky ヴィッキー victor ヴィクター victoria ヴィクトリア vincent ヴィンセント violet ヴァイオレット
walker ウォーカー wang ワン white ホワイト will ウィル william ウィリアム williams ウィリアムズ wilson ウィルソン
xiao シャオ xu シュウ
young ヤング yui ユイ yuki ユキ yuko ユウコ yuna ユナ yuuki ユウキ
zachary ザカリー zack ザック zhang ジャン zhao ジャオ zhou ジョウ zoe ゾーイ zoey ゾーイ
`.trim().split(/\s+/).reduce((a,v,i)=>{if(i%2)a.at(-1).push(v);else a.push([v]);return a},[]));
  const pairs={sha:'シャ',shu:'シュ',sho:'ショ',she:'シェ',shi:'シ',cha:'チャ',chu:'チュ',cho:'チョ',chi:'チ',che:'チェ',tsu:'ツ',kya:'キャ',kyu:'キュ',kyo:'キョ',ryo:'リョ',ryu:'リュ',rya:'リャ',nya:'ニャ',nyu:'ニュ',nyo:'ニョ',ja:'ジャ',ju:'ジュ',jo:'ジョ',je:'ジェ',ji:'ジ',ph:'フ',sh:'シュ',ch:'チ',th:'ス',ck:'ック',qu:'ク',ee:'イー',oo:'ウー',ou:'オウ',ai:'アイ',ei:'エイ',ay:'エイ',ow:'オウ',ea:'イー',ie:'イー'};
  for(const [lead,letters] of Object.entries({'':'アイウエオ',k:'カキクケコ',g:'ガギグゲゴ',s:'サシスセソ',z:'ザジズゼゾ',t:['タ','ティ','トゥ','テ','ト'],d:['ダ','ディ','ドゥ','デ','ド'],n:'ナニヌネノ',h:'ハヒフヘホ',m:'マミムメモ',r:'ラリルレロ',l:'ラリルレロ',p:'パピプペポ',b:'バビブベボ',f:['ファ','フィ','フ','フェ','フォ'],v:['ヴァ','ヴィ','ヴ','ヴェ','ヴォ'],w:['ワ','ウィ','ウ','ウェ','ウォ'],c:'カシクセコ',y:['ヤ','イ','ユ','イェ','ヨ']}))
    [...'aiueo'].forEach((v,i)=>pairs[lead+v]=letters[i]);
  const consonants={b:'ブ',c:'ク',d:'ド',f:'フ',g:'グ',h:'フ',j:'ジ',k:'ク',l:'ル',m:'ム',n:'ン',p:'プ',q:'ク',r:'ー',s:'ス',t:'ト',v:'ヴ',w:'ウ',x:'ックス',y:'イー',z:'ズ'};
  function word(s){
    if(names.has(s))return names.get(s);
    s=s.replace(/([bcdfghjklmnpqrstvwxz])y$/,'$1iー').replace(/ph/g,'f').replace(/([bcdfghjklmnpqrstvwxyz])e$/,'$1');
    let out='';
    while(s){
      if(s[0]===s[1]&&/[bcdfgklmnprst]/.test(s[0])){
        out+=s[0]==='n'?'ン':/[lrm]/.test(s[0])?'':'ッ';s=s.slice(1);continue;
      }
      const match=[3,2,1].find(n=>s.length>=n && pairs[s.slice(0,n)]);
      out+=match?pairs[s.slice(0,match)]:s[0]==='ー'?'ー':consonants[s[0]]||'';
      s=s.slice(match||1);
    }
    return out;
  }
  return input=>input.normalize('NFKD').toLowerCase().replace(/\p{M}|[’']/gu,'').split(/[^a-z]+/).filter(Boolean).map(word).join('・');
})();
