'use strict';
const userNameInput = document.getElementById('user-name');
const assessmentButton = document.getElementById('assessment');
const resultDivision = document.getElementById('result-area');
const tweetDivision = document.getElementById('tweet-area');

assessmentButton.addEventListener(
  'click',
  () => {
    const userName = userNameInput.value;
    if (userName.length === 0) {
      // 名前が空の時は処理を終了する
      return;
    }

    // 診断結果表示エリアの作成
    resultDivision.innerText = '';
    const heading = document.createElement('h3');
    heading.innerText = '診断結果';
    resultDivision.appendChild(heading);

    const paragraph = document.createElement('p');
    const result = assessment(userName);
    paragraph.innerHTML = result;
    resultDivision.appendChild(paragraph);
  }
);

const answers = [
  '###userName###のラッキーカラーは 黒 <span style="display: inline-block; width: 1em; height: 1em; background-color: black; vertical-align: middle; bordor: 1px solid #ccc;"></span>です。',
  '###userName###のラッキーカラーは 赤 <span style="display: inline-block; width: 1em; height: 1em; background-color: red; vertical-align: middle; bordor: 1px solid #ccc;"></span>です。',
  '###userName###のラッキーカラーは 青 <span style="display: inline-block; width: 1em; height: 1em; background-color: blue; vertical-align: middle; bordor: 1px solid #ccc;"></span>です。',
  '###userName###のラッキーカラーは 緑 <span style="display: inline-block; width: 1em; height: 1em; background-color: green; vertical-align: middle; bordor: 1px solid #ccc;"></span>です。',
  '###userName###のラッキーカラーは 白 <span style="display: inline-block; width: 1em; height: 1em; background-color: white; vertical-align: middle; bordor: 1px solid #ccc;"></span>です。',
  '###userName###のラッキーカラーは 紫 <span style="display: inline-block; width: 1em; height: 1em; background-color: purple; vertical-align: middle; bordor: 1px solid #ccc;"></span>です。',
  '###userName###のラッキーカラーは 黄 <span style="display: inline-block; width: 1em; height: 1em; background-color: yellow; vertical-align: middle; bordor: 1px solid #ccc;"></span>です。',
];

/**
 * 名前の文字列を渡すと診断結果を返す関数
 * @param {string} userName ユーザの名前
 * @return {string} 診断結果
 */
function assessment(userName) {
  // 全文字のコード番号を取得してそれを足し合わせる
  let sumOfCharCode = 0;
  for (let i = 0; i < userName.length; i++) {
    sumOfCharCode = sumOfCharCode + userName.charCodeAt(i);
  }

  // 文字のコード番号の合計を回答の数で割って添字の数値を求める
  const index = sumOfCharCode % answers.length;
  let result = answers[index];

  result = result.replaceAll('###userName###', userName);
  return result;
}