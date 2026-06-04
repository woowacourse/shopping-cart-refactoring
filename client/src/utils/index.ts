// string의 length가 인자로 크기와 같은지 확인하는 함수
export const isLength = (str: string, size: number) => str.length === size;

// string의 length가 인자로 크기보다 작은지 확인하는 함수
export const isShorterThan = (str: string, size: number) => str.length < size;

export const isLongerThan = (str: string, size: number) => str.length > size;

// string이 숫자로만 이루어져 있는지 확인하는 함수
export const isNumeric = (str: string) => /^\d+$/.test(str);

// string이 양수인지 확인하는 함수
export const isPositiveNumber = (str: string) => {
  const num = Number(str);
  return !isNaN(num) && num > 0;
};

/*
pipe 만들기로 응집도있게 사용 가능
판단을 미루는 방식으로 구현
(유사한 방식 : 모나드 패턴)
콜백 / 클로저 잘 사용하면 됩니다.

target("12345")
  .pipe(isLength(5), isNumeric, isPositiveNumber)
  .catch((result) => {
    if (result) {
      console.log("유효한 입력입니다");
    } else {
      console.log("유효하지 않은 입력입니다");
    }
  });


*/
