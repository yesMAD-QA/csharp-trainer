/* Уроки. Типы карточек:
   info  — теория: h, p, code, out
   pick  — выбрать ответ: q, code, opts, a (номер верного), why
   slots — расставить карточки в пропуски ___: q, code, bank, a, why
   type  — вписать код в пропуски ___: q, code, a (список вариантов на каждый пропуск), hint, why
   order — собрать программу из строк: q, lines (в верном порядке), why
   out   — написать, что выведет программа: q, code, why (ответ берётся из out)
   out: точный вывод программы; stdin: что вводит пользователь; bad: код намеренно не компилируется */
const COURSE = [
{ title: 'Основы', lessons: [

{ id: 'hello', title: 'Первая программа', cards: [
  { t:'info', h:'Программа — это список команд', p:'Компьютер выполняет команды сверху вниз, по одной. Эта команда печатает текст на экран:', code:`Console.WriteLine("Привет!");`, out:`Привет!` },
  { t:'info', h:'Из чего она состоит', p:'<b>Console</b> — окно с текстом. <b>WriteLine</b> — «напиши строку». В скобках — что написать. Текст всегда в двойных кавычках, а в конце команды стоит точка с запятой.', code:`Console.WriteLine("Я учу C#");`, out:`Я учу C#` },
  { t:'slots', q:'Собери команду, которая печатает «Поехали»', code:`___.___("Поехали");`, bank:['Console','WriteLine','Print','Text'], a:['Console','WriteLine'], out:`Поехали`, why:'Сначала — куда пишем (Console), потом через точку — что делаем (WriteLine).' },
  { t:'type', q:'Чего не хватает в конце команды?', code:`Console.WriteLine("Старт")___`, a:[[';']], out:`Старт`, hint:'Один символ. Им заканчивается почти каждая команда.', why:'Без точки с запятой программа не соберётся.' },
  { t:'pick', q:'Что здесь не так?', code:`console.writeline("Тест");`, opts:['Не хватает кавычек','Нужны заглавные буквы: Console.WriteLine','Лишняя точка с запятой'], a:1, bad:true, why:'C# различает большие и маленькие буквы: console и Console для него — разные слова.' },
  { t:'out', q:'Что появится на экране?', code:`Console.WriteLine("Раз");
Console.WriteLine("Два");`, out:`Раз
Два`, why:'Каждый WriteLine печатает свою строку и переходит на новую.' },
  { t:'info', h:'Write и комментарии', p:'<b>Write</b> печатает текст, но не переходит на новую строку. А всё, что после <b>//</b>, — заметка для человека: программа её пропускает.', code:`// это комментарий
Console.Write("Раз");
Console.Write("Два");`, out:`РазДва` },
  { t:'order', q:'Собери программу, которая выведет «Привет, мир» одной строкой, а ниже — «Пока»', lines:['Console.Write("Привет, ");','Console.WriteLine("мир");','Console.WriteLine("Пока");'], out:`Привет, мир
Пока`, why:'Write оставляет курсор на той же строке, поэтому «мир» встал рядом.' },
  { t:'type', q:'Допиши команду, чтобы напечаталось «Готово»', code:`Console.___("Готово");`, a:[['WriteLine','Write']], out:`Готово`, hint:'«Напиши строку» по-английски, слитно, две заглавные буквы.', why:'WriteLine печатает и переходит на новую строку. Write тоже подошёл бы.' },
]},

{ id: 'vars', title: 'Переменные', cards: [
  { t:'info', h:'Переменная — коробка с подписью', p:'В неё кладут значение, чтобы использовать потом. <b>int</b> — в коробке целое число, <b>age</b> — подпись, <b>30</b> — что положили.', code:`int age = 30;
Console.WriteLine(age);`, out:`30` },
  { t:'pick', q:'Почему age в WriteLine без кавычек?', code:`int age = 30;
Console.WriteLine(age);`, opts:['Чтобы напечатать само слово age','Чтобы напечатать то, что лежит в переменной','Это ошибка'], a:1, out:`30`, why:'С кавычками напечаталось бы слово age, без кавычек — содержимое переменной.' },
  { t:'slots', q:'Создай переменную count со значением 5', code:`___ ___ = ___;
Console.WriteLine(count);`, bank:['int','count','5','"5"','text'], a:['int','count','5'], out:`5`, why:'Порядок такой: тип, имя, знак =, значение.' },
  { t:'info', h:'Текст хранится в string', p:'Для текста есть тип <b>string</b>. Само значение — в кавычках.', code:`string city = "Томск";
Console.WriteLine(city);`, out:`Томск` },
  { t:'type', q:'Какой тип нужен для текста?', code:`___ name = "Аня";
Console.WriteLine(name);`, a:[['string','var','String']], out:`Аня`, hint:'По-английски «строка».', why:'string — тип для текста.' },
  { t:'info', h:'Значение можно поменять', p:'Тип пишут один раз, при создании. Потом — только имя и новое значение. Старое значение пропадает.', code:`int score = 10;
score = 25;
Console.WriteLine(score);`, out:`25` },
  { t:'out', q:'Что выведет программа?', code:`int a = 3;
int b = a;
a = 8;
Console.WriteLine(b);`, out:`3`, why:'В b скопировалось число 3. То, что потом изменили a, на b не влияет.' },
  { t:'order', q:'Собери программу: в переменной сначала 1, потом 2, печатаем в конце', lines:['int x = 1;','x = 2;','Console.WriteLine(x);'], out:`2`, why:'Переменную надо создать раньше, чем менять и печатать.' },
  { t:'type', q:'Положи в level новое значение 7', code:`int level = 1;
___
Console.WriteLine(level);`, a:[['level = 7;']], out:`7`, hint:'Имя, знак равно, число, точка с запятой. Тип второй раз не нужен.', why:'Если написать int ещё раз, будет ошибка: такая переменная уже есть.' },
]},

{ id: 'types', title: 'Типы данных', cards: [
  { t:'info', h:'Пять главных типов', p:'<b>int</b> — целое число<br><b>double</b> — дробное число<br><b>string</b> — текст<br><b>char</b> — один символ<br><b>bool</b> — да или нет', code:`int floors = 9;
double height = 2.7;
string street = "Мира";
char block = 'Б';
bool hasLift = true;
Console.WriteLine(floors);`, out:`9` },
  { t:'slots', q:'Поставь подходящие типы', code:`___ price = 99.5;
___ amount = 3;
___ isPaid = false;
Console.WriteLine(amount);`, bank:['double','int','bool','string','char'], a:['double','int','bool'], out:`3`, why:'Дробное — double, целое — int, да/нет — bool.' },
  { t:'pick', q:'Что случится с этой программой?', code:`int weight = 2.5;`, opts:['В weight окажется 2','В weight окажется 2.5','Она не соберётся'], a:2, bad:true, why:'В int помещаются только целые числа. C# не отбросит дробную часть молча, а покажет ошибку.' },
  { t:'type', q:'Объяви переменную для дробного числа', code:`___ temp = 36.6;
Console.WriteLine(temp);`, a:[['double','var']], out:`36.6`, hint:'По-английски «двойной».', why:'double хранит дробные числа. В коде дробь пишут через точку. На экране компьютера с русскими настройками будет запятая: 36,6.' },
  { t:'pick', q:'Чем отличаются эти кавычки?', code:`char letter = 'A';
string word = "A";
Console.WriteLine(letter);`, opts:['Ничем','Одинарные — для одного символа, двойные — для текста','Одинарные — для чисел'], a:1, out:`A`, why:'char — ровно один символ в одинарных кавычках. string — текст любой длины в двойных.' },
  { t:'info', h:'var: тип подберётся сам', p:'Если написать <b>var</b>, C# определит тип по значению справа. Тип при этом настоящий и больше не меняется.', code:`var pages = 120;
var title = "Отчёт";
Console.WriteLine(title);`, out:`Отчёт` },
  { t:'pick', q:'Какой тип получит переменная?', code:`var flag = true;
Console.WriteLine(flag);`, opts:['string','bool','int'], a:1, out:`True`, why:'true — это значение типа bool. На экран оно выводится с большой буквы: True.' },
  { t:'type', q:'Впиши значение «да» для bool', code:`bool isReady = ___;
Console.WriteLine(isReady);`, a:[['true']], out:`True`, hint:'Маленькими буквами и без кавычек.', why:'В коде true и false пишут с маленькой буквы.' },
  { t:'slots', q:'Подбери значения к типам', code:`char grade = ___;
string note = ___;
int year = ___;
Console.WriteLine(note);`, bank:[`'A'`,'"Хорошо"','2026','20.26','true'], a:[`'A'`,'"Хорошо"','2026'], out:`Хорошо`, why:'Смотри на кавычки: одинарные — char, двойные — string, без кавычек — число.' },
]},

{ id: 'math', title: 'Арифметика', cards: [
  { t:'info', h:'Считаем', p:'Знаки: <b>+</b>, <b>-</b>, <b>*</b> (умножить), <b>/</b> (разделить). Умножение и деление — раньше сложения, скобки — раньше всего.', code:`int total = 2 + 3 * 4;
Console.WriteLine(total);`, out:`14` },
  { t:'out', q:'Что получится?', code:`Console.WriteLine((2 + 3) * 4);`, out:`20`, why:'Скобки считаются первыми: 5 * 4.' },
  { t:'info', h:'Ловушка: деление целых', p:'Если оба числа целые, результат тоже целый: дробная часть отбрасывается. Чтобы получить дробь, сделай хотя бы одно число дробным.', code:`Console.WriteLine(7 / 2);
Console.WriteLine(7.0 / 2);`, out:`3
3.5` },
  { t:'out', q:'Что выведет программа?', code:`Console.WriteLine(9 / 4);`, out:`2`, why:'Оба числа целые, поэтому вместо 2.25 остаётся 2. Это не округление, а отбрасывание.' },
  { t:'info', h:'Остаток от деления: %', p:'7 конфет на 2 человек: по 3 каждому и 1 лишняя. Эту лишнюю и даёт <b>%</b>. Если <b>x % 2</b> равно 0, число чётное.', code:`Console.WriteLine(7 % 2);
Console.WriteLine(8 % 2);`, out:`1
0` },
  { t:'slots', q:'17 яблок, в коробку входит 5. Сколько полных коробок и сколько останется?', code:`int boxes = 17 ___ 5;
int rest = 17 ___ 5;
Console.WriteLine(boxes);
Console.WriteLine(rest);`, bank:['/','%','*','-'], a:['/','%'], out:`3
2`, why:'17 / 5 — три полные коробки, 17 % 5 — два яблока остались.' },
  { t:'info', h:'Короткая запись', p:'<b>x += 5</b> — то же, что x = x + 5. Так же работают -=, *= и /=. А <b>x++</b> прибавляет единицу.', code:`int x = 10;
x += 5;
x++;
Console.WriteLine(x);`, out:`16` },
  { t:'type', q:'Прибавь к sum число 30 короткой записью', code:`int sum = 100;
sum ___ 30;
Console.WriteLine(sum);`, a:[['+=']], out:`130`, hint:'Два символа: плюс и равно.', why:'sum += 30 — то же, что sum = sum + 30.' },
  { t:'type', q:'Увеличь lives на единицу', code:`int lives = 2;
___
Console.WriteLine(lives);`, a:[['lives++;','++lives;','lives += 1;','lives = lives + 1;','lives = 1 + lives;','lives = 3;']], out:`3`, hint:'Имя переменной и два плюса. Не забудь точку с запятой.', why:'Чаще всего пишут lives++;' },
  { t:'out', q:'Проследи по шагам. Что выведет?', code:`int n = 5;
n *= 2;
n -= 3;
n++;
Console.WriteLine(n);`, out:`8`, why:'5 → 10 → 7 → 8.' },
]},

{ id: 'strings', title: 'Строки', cards: [
  { t:'info', h:'Склеиваем текст', p:'Знак <b>+</b> между строками соединяет их. Пробел сам не появится — его надо написать.', code:`string name = "Олег";
Console.WriteLine("Привет, " + name);`, out:`Привет, Олег` },
  { t:'out', q:'Что выведет? Подумай про кавычки', code:`Console.WriteLine("2" + "3");`, out:`23`, why:'В кавычках это текст, а не числа. Тексты склеиваются.' },
  { t:'info', h:'Удобнее: подстановка', p:'Поставь <b>$</b> перед кавычками, и переменные можно вставлять прямо в текст, в фигурных скобках.', code:`string name = "Олег";
int age = 30;
Console.WriteLine($"{name}, {age} лет");`, out:`Олег, 30 лет` },
  { t:'type', q:'Какой символ включает подстановку?', code:`int n = 4;
Console.WriteLine(___"Этаж {n}");`, a:[['$']], out:`Этаж 4`, hint:'Знак доллара.', why:'Без $ напечаталось бы буквально: Этаж {n}.' },
  { t:'slots', q:'Должно получиться: «Томск: -12»', code:`string city = "Томск";
int t = -12;
Console.WriteLine($"___: ___");`, bank:['{city}','{t}','city','(t)'], a:['{city}','{t}'], out:`Томск: -12`, why:'Внутри строки с $ переменные берут в фигурные скобки.' },
  { t:'info', h:'Что умеет строка', p:'<b>Length</b> — длина. <b>ToUpper()</b> — все буквы заглавные, <b>ToLower()</b> — строчные. <b>Contains("...")</b> — есть ли внутри такой текст.', code:`string s = "Труба";
Console.WriteLine(s.Length);
Console.WriteLine(s.ToUpper());
Console.WriteLine(s.Contains("уб"));`, out:`5
ТРУБА
True` },
  { t:'type', q:'Выведи длину слова', code:`string word = "Кабель";
Console.WriteLine(word.___);`, a:[['Length']], out:`6`, hint:'«Длина» по-английски, с большой буквы, без скобок.', why:'Length — это свойство, поэтому скобок нет. У действий вроде ToUpper() скобки есть.' },
  { t:'pick', q:'Что выведет программа?', code:`string s = "abc";
s.ToUpper();
Console.WriteLine(s);`, opts:['ABC','abc','Ошибку'], a:1, out:`abc`, why:'ToUpper() не меняет строку, а возвращает новую. Чтобы сохранить результат: s = s.ToUpper();' },
  { t:'order', q:'Собери программу, которая печатает «ИТОГО: 15»', lines:['int sum = 15;','string label = "итого";','label = label.ToUpper();','Console.WriteLine($"{label}: {sum}");'], alt:[[1,0,2,3],[1,2,0,3]], out:`ИТОГО: 15`, why:'Результат ToUpper() надо сохранить обратно в label до печати.' },
]},

{ id: 'input', title: 'Ввод с клавиатуры', cards: [
  { t:'info', h:'Спрашиваем пользователя', p:'<b>Console.ReadLine()</b> ждёт, пока человек введёт текст и нажмёт Enter, и отдаёт этот текст. Здесь ввели «Ира».', code:`Console.WriteLine("Как тебя зовут?");
string name = Console.ReadLine();
Console.WriteLine($"Привет, {name}");`, stdin:'Ира', out:`Как тебя зовут?
Привет, Ира` },
  { t:'type', q:'Прочитай строку, которую ввёл пользователь', code:`string city = Console.___();
Console.WriteLine(city);`, stdin:'Омск', a:[['ReadLine']], out:`Омск`, hint:'Как WriteLine, только «прочитай».', why:'WriteLine пишет, ReadLine читает.' },
  { t:'info', h:'Ввод — всегда текст', p:'Даже если ввели 25, это текст «25». Чтобы считать, преврати его в число: <b>int.Parse(...)</b>. Здесь ввели 25.', code:`string text = Console.ReadLine();
int age = int.Parse(text);
Console.WriteLine(age + 1);`, stdin:'25', out:`26` },
  { t:'pick', q:'Пользователь ввёл 5. Что на экране?', code:`string s = Console.ReadLine();
Console.WriteLine(s + 1);`, stdin:'5', opts:['6','51','Ошибка'], a:1, out:`51`, why:'s — это текст, поэтому + склеивает: «5» и «1».' },
  { t:'slots', q:'Преврати текст в число и удвой (ввели 21)', code:`string s = Console.ReadLine();
int n = ___.___(s);
Console.WriteLine(n * 2);`, stdin:'21', bank:['int','Parse','string','ReadLine'], a:['int','Parse'], out:`42`, why:'int.Parse разбирает текст и возвращает целое число.' },
  { t:'pick', q:'Что будет, если вместо числа ввести «привет»?', code:`int n = int.Parse("привет");`, opts:['n станет 0','Программа упадёт с ошибкой','n станет текстом'], a:1, throws:true, why:'Такая ошибка называется FormatException. Как её обрабатывать — в одном из следующих модулей.' },
  { t:'type', q:'Допиши превращение в число. Ввели 8', code:`int side = ___(Console.ReadLine());
Console.WriteLine(side * side);`, stdin:'8', a:[['int.Parse','Convert.ToInt32','Int32.Parse']], out:`64`, hint:'Тип, точка и слово «разобрать» по-английски.', why:'Чтение и превращение часто пишут одной строкой.' },
  { t:'order', q:'Собери калькулятор: два числа на входе, сумма на выходе (ввели 4 и 6)', lines:['int a = int.Parse(Console.ReadLine());','int b = int.Parse(Console.ReadLine());','int sum = a + b;','Console.WriteLine($"Сумма: {sum}");'], alt:[[1,0,2,3]], stdin:'4\n6', out:`Сумма: 10`, why:'Сначала получаем оба числа, потом считаем, потом печатаем.' },
]},
]},

{ title: 'Условия и циклы', lessons: [

{ id: 'compare', title: 'Сравнения', cards: [
  { t:'info', h:'Вопрос с ответом да или нет', p:'Сравнение даёт <b>bool</b>: True или False. Знаки: <b>&gt;</b> больше, <b>&lt;</b> меньше, <b>&gt;=</b> больше или равно, <b>&lt;=</b> меньше или равно.', code:`int age = 20;
Console.WriteLine(age >= 18);
Console.WriteLine(age < 10);`, out:`True
False` },
  { t:'info', h:'Равно — это два знака', p:'<b>=</b> кладёт значение в переменную. <b>==</b> спрашивает, равны ли значения. <b>!=</b> — «не равно».', code:`int x = 5;
Console.WriteLine(x == 5);
Console.WriteLine(x != 5);`, out:`True
False` },
  { t:'type', q:'Проверь, что код равен 1234', code:`int code = 1234;
bool ok = code ___ 1234;
Console.WriteLine(ok);`, a:[['==','>=','<=']], out:`True`, hint:'Не один знак «равно», а два.', why:'Для проверки на равенство нужно ==.' },
  { t:'out', q:'Что выведет? Граница — хитрое место', code:`int limit = 100;
Console.WriteLine(limit > 100);`, out:`False`, why:'100 не больше 100. Чтобы граница входила, нужно >=.' },
  { t:'slots', q:'Расставь знаки, чтобы везде вышло True', code:`Console.WriteLine(3 ___ 7);
Console.WriteLine(7 ___ 7);
Console.WriteLine(9 ___ 7);`, bank:['<','==','>','='], a:['<','==','>'], out:`True
True
True`, why:'Один знак = здесь не подойдёт: он присваивает, а не сравнивает.' },
  { t:'pick', q:'Равны ли эти строки?', code:`Console.WriteLine("Да" == "да");`, opts:['True','False','Ошибка'], a:1, out:`False`, why:'Регистр важен и внутри строк: «Д» и «д» — разные символы.' },
  { t:'type', q:'Проверь, что число чётное: остаток от деления на 2 равен нулю', code:`int n = 14;
bool even = n ___ 2 == 0;
Console.WriteLine(even);`, a:[['%']], out:`True`, hint:'Знак остатка из урока про арифметику.', why:'n % 2 == 0 — самая частая проверка на чётность.' },
  { t:'out', q:'Что выведет программа?', code:`int a = 4;
int b = 6;
bool r = a + b != 10;
Console.WriteLine(r);`, out:`False`, why:'a + b равно 10, а спрашивают «не равно ли?». Ответ: нет.' },
]},

{ id: 'if', title: 'if и else', cards: [
  { t:'info', h:'Если…', p:'Код в фигурных скобках выполнится, только когда условие верно. После <b>if (...)</b> точка с запятой не нужна.', code:`int temp = 31;
if (temp > 30)
{
    Console.WriteLine("Жарко");
}`, out:`Жарко` },
  { t:'slots', q:'Напечатай «Взрослый», если age не меньше 18', code:`int age = 18;
___ (age ___ 18)
{
    Console.WriteLine("Взрослый");
}`, bank:['if','>=','>','when'], a:['if','>='], out:`Взрослый`, why:'«Не меньше» — значит больше или равно: 18 тоже подходит.' },
  { t:'info', h:'…иначе', p:'<b>else</b> срабатывает, когда условие неверно. Выполнится всегда ровно одна из двух веток.', code:`int money = 50;
if (money >= 100)
{
    Console.WriteLine("Хватает");
}
else
{
    Console.WriteLine("Мало");
}`, out:`Мало` },
  { t:'type', q:'Допиши вторую ветку', code:`bool online = false;
if (online)
{
    Console.WriteLine("В сети");
}
___
{
    Console.WriteLine("Не в сети");
}`, a:[['else','else if (!online)']], out:`Не в сети`, hint:'«Иначе» по-английски.', why:'bool можно ставить в условие сам по себе, без == true.' },
  { t:'info', h:'Несколько вариантов', p:'Цепочка <b>else if</b> проверяется сверху вниз и останавливается на первом верном условии.', code:`int score = 75;
if (score >= 90)
{
    Console.WriteLine("Отлично");
}
else if (score >= 60)
{
    Console.WriteLine("Хорошо");
}
else
{
    Console.WriteLine("Ещё раз");
}`, out:`Хорошо` },
  { t:'pick', q:'score = 95. Что напечатается?', code:`int score = 95;
if (score >= 60)
{
    Console.WriteLine("Хорошо");
}
else if (score >= 90)
{
    Console.WriteLine("Отлично");
}`, opts:['Отлично','Хорошо','Хорошо и Отлично'], a:1, out:`Хорошо`, why:'95 >= 60 верно, и дальше проверка не идёт. Частый баг: строгие условия надо ставить первыми.' },
  { t:'order', q:'Собери проверку: чётное число или нет', lines:['int n = 7;','if (n % 2 == 0)','{ Console.WriteLine("Чётное"); }','else','{ Console.WriteLine("Нечётное"); }'], out:`Нечётное`, why:'Переменная, условие, ветка «да», else, ветка «нет».' },
  { t:'type', q:'Напиши условие целиком: x больше нуля', code:`int x = 3;
if ___
{
    Console.WriteLine("Плюс");
}`, a:[['(x > 0)','(0 < x)','(x >= 1)']], out:`Плюс`, hint:'Условие вместе с круглыми скобками.', why:'Круглые скобки вокруг условия обязательны.' },
]},

{ id: 'logic', title: 'И, ИЛИ, НЕ', cards: [
  { t:'info', h:'&& — и то, и другое', p:'Верно, только когда верны обе части. Так проверяют, что число попадает в диапазон.', code:`int t = 22;
Console.WriteLine(t > 18 && t < 25);`, out:`True` },
  { t:'pick', q:'Как проверить, что x между 1 и 10?', opts:['1 < x < 10','x > 1 && x < 10','x > 1, x < 10'], a:1, why:'Запись 1 < x < 10 из математики в C# не работает. Нужны два сравнения через &&.' },
  { t:'info', h:'|| — хотя бы одно', p:'Верно, если верна любая часть или обе.', code:`string day = "вс";
bool off = day == "сб" || day == "вс";
Console.WriteLine(off);`, out:`True` },
  { t:'slots', q:'Скидка — детям до 12 или пенсионерам от 65', code:`int age = 70;
if (age < 12 ___ age ___ 65)
{
    Console.WriteLine("Скидка");
}`, bank:['||','>=','&&','=='], a:['||','>='], out:`Скидка`, why:'С && скидку не получил бы никто: нельзя быть младше 12 и старше 65 сразу.' },
  { t:'info', h:'! — наоборот', p:'Восклицательный знак переворачивает: True становится False, и обратно.', code:`bool isOpen = false;
if (!isOpen)
{
    Console.WriteLine("Закрыто");
}`, out:`Закрыто` },
  { t:'type', q:'Пусти, если билет есть И человек не опоздал', code:`bool ticket = true;
bool late = false;
if (ticket ___ !late)
{
    Console.WriteLine("Проходи");
}`, a:[['&&','&']], out:`Проходи`, hint:'Два одинаковых символа.', why:'&& — обе части должны быть верны.' },
  { t:'out', q:'Что выведет программа?', code:`bool a = true;
bool b = false;
Console.WriteLine(a && !b);`, out:`True`, why:'!b — это True, а True && True — True.' },
  { t:'type', q:'Напиши проверку: файл НЕ сохранён', code:`bool saved = false;
if (___)
{
    Console.WriteLine("Сохрани файл");
}`, a:[['!saved','saved == false','saved != true','false == saved']], out:`Сохрани файл`, hint:'Один знак и имя переменной.', why:'!saved читается «не saved».' },
  { t:'out', q:'Посложнее: && считается раньше, чем ||', code:`bool r = true || false && false;
Console.WriteLine(r);`, out:`True`, why:'Сначала false && false даёт False, потом true || False — True. В своём коде лучше ставить скобки.' },
]},

{ id: 'while', title: 'Цикл while', cards: [
  { t:'info', h:'Повторяй, пока верно', p:'<b>while</b> проверяет условие, выполняет код в скобках и возвращается к проверке. И так, пока условие не станет неверным.', code:`int n = 1;
while (n <= 3)
{
    Console.WriteLine(n);
    n++;
}`, out:`1
2
3` },
  { t:'slots', q:'Обратный отсчёт от 3 до 1', code:`int n = 3;
___ (n ___ 0)
{
    Console.WriteLine(n);
    ___;
}`, bank:['while','>','n--','n++','if','<'], a:['while','>','n--'], out:`3
2
1`, why:'n-- уменьшает на единицу. Когда n дойдёт до 0, цикл остановится.' },
  { t:'pick', q:'Что будет, если забыть n++?', code:`int n = 1;
while (n <= 3)
{
    Console.WriteLine(n);
}`, opts:['Напечатает 1 и остановится','Будет печатать 1 бесконечно','Не соберётся'], a:1, loops:true, why:'n навсегда останется 1, и условие всегда верно. Это бесконечный цикл: программа зависнет.' },
  { t:'out', q:'Что выведет программа?', code:`int x = 1;
while (x < 20)
{
    x *= 3;
}
Console.WriteLine(x);`, out:`27`, why:'1 → 3 → 9 → 27. Число 27 уже не меньше 20, цикл закончился. Печать — после цикла, поэтому одна.' },
  { t:'type', q:'Допиши шаг, чтобы вышло 2, 4, 6', code:`int n = 2;
while (n <= 6)
{
    Console.WriteLine(n);
    ___
}`, a:[['n += 2;','n = n + 2;','n = 2 + n;']], out:`2
4
6`, hint:'Короткая запись «прибавить 2». С точкой с запятой.', why:'Шаг цикла может быть любым.' },
  { t:'info', h:'Копим сумму', p:'Частый приём: до цикла завести переменную с нулём, а внутри прибавлять к ней.', code:`int sum = 0;
int i = 1;
while (i <= 4)
{
    sum += i;
    i++;
}
Console.WriteLine(sum);`, out:`10` },
  { t:'order', q:'Собери цикл, который печатает «Тук» два раза', lines:['int i = 0;','while (i < 2)','{','Console.WriteLine("Тук");','i++;','}'], alt:[[0,1,2,4,3,5]], out:`Тук
Тук`, why:'При i = 0 и i = 1 условие верно, при i = 2 — уже нет.' },
  { t:'type', q:'Спрашивай пароль, пока он неверный (ввели: 111, потом 777)', code:`string p = Console.ReadLine();
while (p ___ "777")
{
    Console.WriteLine("Неверно");
    p = Console.ReadLine();
}
Console.WriteLine("Вход");`, stdin:'111\n777', a:[['!=']], out:`Неверно
Вход`, hint:'«Не равно»: два символа.', why:'Цикл крутится, пока пароль не равен нужному.' },
]},

{ id: 'for', title: 'Цикл for', cards: [
  { t:'info', h:'Всё в одной строке', p:'В скобках <b>for</b> три части через точку с запятой: старт, условие, шаг. Удобно, когда известно, сколько раз повторять.', code:`for (int i = 0; i < 3; i++)
{
    Console.WriteLine(i);
}`, out:`0
1
2` },
  { t:'pick', q:'Сколько раз сработает цикл?', code:`for (int i = 0; i < 5; i++)
{
    Console.Write("*");
}`, opts:['4','5','6'], a:1, out:`*****`, why:'i пробегает 0, 1, 2, 3, 4 — это пять значений. Счёт с нуля в программировании обычен.' },
  { t:'slots', q:'Напечатай числа от 1 до 3', code:`for (int i = ___; i ___ 3; ___)
{
    Console.WriteLine(i);
}`, bank:['1','<=','i++','0','<','i--'], a:['1','<=','i++'], out:`1
2
3`, why:'Начинаем с 1 и включаем 3, поэтому <=.' },
  { t:'type', q:'Допиши условие: i меньше 4', code:`for (int i = 0; ___; i++)
{
    Console.Write(i);
}`, a:[['i < 4','i <= 3','4 > i','i != 4']], out:`0123`, hint:'Сравнение без скобок и без точки с запятой.', why:'Точки с запятой уже стоят: они разделяют три части for.' },
  { t:'out', q:'Что выведет? Числа печатаются слитно', code:`for (int i = 3; i > 0; i--)
{
    Console.Write(i);
}`, out:`321`, why:'i-- идёт вниз: 3, 2, 1. При 0 условие уже неверно.' },
  { t:'info', h:'break и continue', p:'<b>break</b> сразу выходит из цикла. <b>continue</b> пропускает остаток этого шага и переходит к следующему.', code:`for (int i = 1; i <= 9; i++)
{
    if (i == 2) continue;
    if (i == 5) break;
    Console.Write(i);
}`, out:`134` },
  { t:'type', q:'Останови цикл, когда i дойдёт до 3', code:`for (int i = 1; i <= 100; i++)
{
    Console.Write(i);
    if (i == 3) ___
}`, a:[['break;']], out:`123`, hint:'«Прервать» по-английски, с точкой с запятой.', why:'break прекращает цикл, и оставшиеся 97 шагов не выполняются.' },
  { t:'order', q:'Посчитай сумму чисел от 1 до 5', lines:['int sum = 0;','for (int i = 1; i <= 5; i++)','{','sum += i;','}','Console.WriteLine(sum);'], out:`15`, why:'Сумма заводится до цикла, а печатается после.' },
  { t:'type', q:'Впиши весь заголовок цикла: i от 0, пока меньше 3, шаг 1', code:`___
{
    Console.Write("Ля");
}`, a:[['for (int i = 0; i < 3; i++)','for (int i = 0; i < 3; ++i)','for (int i = 0; i < 3; i += 1)','for (int i = 0; i <= 2; i++)','for (var i = 0; i < 3; i++)']], out:`ЛяЛяЛя`, hint:'for (int i = …; i < …; i++)', why:'Эту строку программисты пишут чаще всего. Полезно набивать её руками.' },
]},

{ id: 'project1', title: 'Практика: мини-программы', cards: [
  { t:'info', h:'Собираем всё вместе', p:'Новой теории здесь нет. Впереди несколько маленьких программ из того, что ты уже знаешь: переменные, условия и циклы.' },
  { t:'slots', q:'Таблица умножения на 7 (первые три строки)', code:`for (int i = 1; i <= 3; i++)
{
    Console.WriteLine($"7 x ___ = ___");
}`, bank:['{i}','{7 * i}','i','{7 + i}'], a:['{i}','{7 * i}'], out:`7 x 1 = 7
7 x 2 = 14
7 x 3 = 21`, why:'В фигурных скобках можно не только подставлять переменную, но и считать.' },
  { t:'type', q:'Посчитай, сколько чётных чисел от 1 до 10', code:`int count = 0;
for (int i = 1; i <= 10; i++)
{
    if (___)
    {
        count++;
    }
}
Console.WriteLine(count);`, a:[['i % 2 == 0','0 == i % 2','i % 2 != 1']], out:`5`, hint:'Остаток от деления i на 2 равен нулю.', why:'Счётчик растёт только на чётных: 2, 4, 6, 8, 10.' },
  { t:'slots', q:'Угадай число: подсказки «больше» и «меньше» (ввели 5, 9, 7)', code:`int secret = 7;
int g = int.Parse(Console.ReadLine());
while (g ___ secret)
{
    if (g ___ secret)
        Console.WriteLine("Больше");
    ___
        Console.WriteLine("Меньше");
    g = int.Parse(Console.ReadLine());
}
Console.WriteLine("Угадал!");`, stdin:'5\n9\n7', bank:['!=','<','else','==','>','break;'], a:['!=','<','else'], out:`Больше
Меньше
Угадал!`, why:'Пока не угадали — подсказываем. Если в ветке одна команда, фигурные скобки можно не писать.' },
  { t:'pick', q:'Программа должна печатать 1, 2, 3, но печатает 1, 2. В чём баг?', code:`for (int i = 1; i < 3; i++)
{
    Console.WriteLine(i);
}`, opts:['i надо начинать с 0','Нужно i <= 3 вместо i < 3','Нужен break'], a:1, out:`1
2`, why:'Ошибка на единицу — одна из самых частых. Границы циклов стоит проверять всегда.' },
  { t:'info', h:'Задача с собеседований: FizzBuzz', p:'Для чисел по порядку: делится на 3 — Fizz, на 5 — Buzz, на оба — FizzBuzz, иначе само число. Следующие две карточки — про неё.' },
  { t:'pick', q:'Какое условие проверять первым?', opts:['Делится на 3','Делится на 5','Делится и на 3, и на 5'], a:2, why:'Иначе 15 попадёт в ветку «делится на 3», и до FizzBuzz дело не дойдёт.' },
  { t:'type', q:'Допиши FizzBuzz', code:`for (int i = 14; i <= 18; i++)
{
    if (i % 3 == 0 ___ i % 5 == 0)
        Console.WriteLine("FizzBuzz");
    else if (i % 3 == 0)
        Console.WriteLine("Fizz");
    else if (i % 5 ___ 0)
        Console.WriteLine("Buzz");
    else
        Console.WriteLine(___);
}`, a:[['&&','&'],['=='],['i']], out:`14
FizzBuzz
16
17
Fizz`, hint:'«И», «равно», а в конце — само число.', why:'Ты только что решил задачу, которую правда дают на собеседованиях.' },
  { t:'order', q:'Нарисуй ступеньки: *, **, ***', lines:['string row = "";','for (int i = 1; i <= 3; i++)','{','row += "*";','Console.WriteLine(row);','}'], out:`*
**
***`, why:'На каждом шаге строка становится длиннее на звёздочку, и мы её печатаем.' },
]},
]},
];
if (typeof module !== 'undefined') module.exports = COURSE;
