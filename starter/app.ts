export {};
// inicjowanie obiektów i zmiennych

const maksEnergia : number = 10;
type kierunek = "lewo" | "prawo";

type rzeczy = "karta" | "bezpiecznik";
interface pokoje
{
    nazwa: string;
    opis: string;
    rzeczy?: rzeczy;
}

interface Gracze
{
    pokojID: number;
    energia: number;
    rzeczy: rzeczy[];

    swiatlo: boolean;
    status: statusGry;
}
let gracze: Gracze;

const pokoj: pokoje[] =
[
    { nazwa: "Recepcja", opis: "ozgladasz sie po lekko zakurzonym pomieszczeniu, nie jest ono brudne ale widać że ktoś dawno nie odkurzał", rzeczy: "karta"},
    { nazwa: "Magazyn", opis: "Rozglądasz sie po magazynie, Widzisz dużo półek, regałów i lużno porozrzucanych rzeczy, oraz kable rj-45", rzeczy: "bezpiecznik"},
    { nazwa: "Serwerownia", opis: "Rozglądasz sie po serwerownu, Skąd szkoła miała tyle pieniędzy na tyle serwerów, są tu rzędy serwerów a na końcu pomieszczenia skrzynka zasilająca"},
    { nazwa: "Wyjście", opis: "Wyjście z serwerownii, Duze stalowe drzwi zamykane na kartę, nic ich siłą nie ruszy"}
];

function tekstHTML(id: string, tekst: string): void
{
    document.getElementById(id).textContent = tekst;
}
function startGry(): void
{
    gracze = {pokojID: 0, energia: maksEnergia, rzeczy: [], swiatlo: false, status: "W trakcie"};
    alert("Gra rozpoczęta. Spróbuj wyjść z serwerownii. Powodzenia!")
}

function zakonczTure(): void
{
    gracze.energia--;
    alert("Pozostała energia: " + gracze.energia);
}

function pomoc(): void
{
    let tekst: string;

    tekst += 'Dostepne: start(), pomoc(), status(), mapa(), rozejrzyj(), idz("prawo"), idz("lewo"), akcja("karta"), akcja("bezpiecznik"), akcja("napraw"), akcja("wyjdz")'
}