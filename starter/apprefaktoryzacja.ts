export {};
// inicjowanie obiektów i zmiennych

const funkcje: Record<string, () => void> = 
{
    startGry, 
    zbierz,
    status,
    pomoc,
    przywrocZasilanie,
    Otworzdrzwi
}
const maksEnergia : number = 20;
type kierunek = "lewo" | "prawo";
type rzeczy = "karta" | "bezpiecznik";
type statusGry = "trwa" | "wygrana" | "przegrana";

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
    { nazwa: "Recepcja", opis: "Rozgladasz sie po lekko zakurzonym pomieszczeniu, nie jest ono brudne ale widać że ktoś dawno nie odkurzał", rzeczy: "karta"},
    { nazwa: "Magazyn", opis: "Rozglądasz sie po magazynie, Widzisz dużo półek, regałów i lużno porozrzucanych rzeczy, oraz kable rj-45", rzeczy: "bezpiecznik"},
    { nazwa: "Serwerownia", opis: "Rozglądasz sie po serwerownii, Skąd szkoła miała tyle pieniędzy na tyle serwerów, są tu rzędy serwerów a na końcu pomieszczenia skrzynka zasilająca"},
    { nazwa: "Wyjście", opis: "Wyjście z serwerownii, Duze stalowe drzwi zamykane na kartę, nic ich siłą nie ruszy"}
];

function tekstHTML(id: string, tekst: string): void
{
    document.getElementById(id)!.textContent = tekst;
}

function startGry(): void
{
    gracze = {pokojID: 0, energia: maksEnergia, rzeczy: [], swiatlo: false, status: "trwa"};
    alert("Gra rozpoczęta. Spróbuj wyjść z serwerownii. Powodzenia!");
    rozejrzyj();
    rozejrzyjRzeczy();
}

function status():void
{
    let tekst: string = "";


}
function rozejrzyj(): void
{
    tekstHTML('tekstMapa', 'Jesteś w pomieszczeniu: ' + pokoj[gracze.pokojID].nazwa + ' | ' + pokoj[gracze.pokojID].opis);
    tekstHTML('energia', "Zostało ci " + gracze.energia + "/20 energii");

    if(gracze.energia == 0)
    {
        alert("KONIEC GRY! Nie udało ci się uciec, utknąłeś tutaj do czasu kiedy kolejna ofiara tu trafi...");
        gracze.status = "przegrana";
        alert("Aby rozpocząć jeszcze raz, wpisz startGry");
    }
}

function pomoc(): void
{
    let tekst: string = "";

    tekst += 'Dostepne komendy: start, pomoc, status, zbierz, przywrocZasilanie, Otworzdrzwi';
    tekst += '\nSą cztery pokoje. Każde przemieszczenie się do innego pokoju kosztuje jedną energię';
    tekst += '\nŻeby wyjść z serwerowni musisz odzyskać zasilanie oraz posiadać kartę';
    tekst += '\nKażde próby zabrania karty z recepcji kosztują jedną energię. Nie można zabrać bezpiecznika z recepcji. Naprawa zasilania bez przedmiotu nie działa.';

    alert(tekst);
}

document.getElementById("lewo")!.addEventListener("click", (event) => {
    event.preventDefault();

    if(gracze.status == "trwa")
    {
        let sprawdz: number = gracze.pokojID - 1;
        if(sprawdz < 0)
        {
          tekstHTML('tekstAkcja', 'Napotkałeś na ścianę. Nie zdjęto energii.')
        }
        else
        {
            gracze.pokojID--;
            gracze.energia--;
        }
        rozejrzyj();
        rozejrzyjRzeczy();
    }
    else
    {
        alert("Nie możesz wykonać już działań, ponieważ gra się dla ciebie skończyła. Wpisz startGry, aby rozpocząć ponownie,")
    }
});

document.getElementById("prawo")!.addEventListener("click", (event) => {
    event.preventDefault();
    if(gracze.status == "trwa")
    {
        let sprawdz: number = gracze.pokojID + 1;
        if(sprawdz > 3)
        {
            tekstHTML('tekstAkcja', 'Napotkałeś na ścianę. Nie zdjęto energii.')
        }
        else
        {
            gracze.pokojID++;
            gracze.energia--;
        }
        rozejrzyj();
        rozejrzyjRzeczy();
    }
    else
    {
        alert("Nie możesz wykonać już działań, ponieważ gra się dla ciebie skończyła. Wpisz startGry, aby rozpocząć ponownie,")
    }
});

document.getElementById("potwierdzAkcja")!.addEventListener("click", (event) => {
    event.preventDefault();
    if(gracze.status == "trwa")
    {
        const poleWartosc = document.getElementById("akcja") as HTMLInputElement;
        const komenda = poleWartosc.value.trim();

        if(komenda == '')
           {alert("Nie można wykonać tej komendy. Powód: Pusta wartość");}

        else if(funkcje[komenda])
            {funkcje[komenda]();}
        else
            {alert("Nie można wykonać tej komendy. Powód: Ta komenda nie istnieje.");}

        document.getElementById("akcja")!.textContent = '';
    }
    else
    {
        alert("Nie możesz wykonać już działań, ponieważ gra się dla ciebie skończyła. Wpisz startGry, aby rozpocząć ponownie,")
    }
})
function rozejrzyjRzeczy(): void
{
    const przedmiot = pokoj[gracze.pokojID].rzeczy;

    if(gracze.pokojID === 0 || gracze.pokojID === 1)
    {
        if(przedmiot !== undefined)
        {
            if(!gracze.rzeczy.includes(przedmiot))
            {
                tekstHTML("tekstRzecz", "W tym pokoju leży " + przedmiot + ". Zabierz go za pomocą komendy zbierz.")
            }
        }
    }
    else if(gracze.pokojID === 2)
    {
        if(!gracze.rzeczy.includes("bezpiecznik"))
        {
            tekstHTML("tekstRzecz", "Widzisz przełącznik światła, lecz czegoś brakuje. Wpisz przywrocZasilanie, aby się dowiedzieć jakiego przedmiotu brakuje.")
        }
        else
        {
            tekstHTML("tekstRzecz", "Masz rzecz do przywrócenia zasilania. Aby to wykonać, wpisz jeszcze raz przywrocZasilanie.");
        }
    }
    else if(gracze.pokojID === 3)
    {
        if(gracze.swiatlo == false)
            tekstHTML("tekstRzecz", "Jest tak ciemno, że tylko widzisz cieńką linię światła pomiędzy drzwiami. Najpierw znajdź sposób, żeby przywrócić zasilanie.")

        else if(gracze.swiatlo == true && !gracze.rzeczy.includes("karta"))
            tekstHTML("tekstRzecz", "Te drzwi są zamknięte kartą identyfikacyjną, ty tego nie posiadasz. Znajdź kartę.")

        else if(gracze.swiatlo == true && gracze.rzeczy.includes("karta"))
            tekstHTML("tekstRzecz", "Już wszystko gotowe! Wystarczy tylko wpisać Otworzdrzwi.")
    }
}

function zbierz():void
{
    const przedmiot = pokoj[gracze.pokojID].rzeczy;

    if(gracze.pokojID === 0 || gracze.pokojID === 1)
    {
        if(przedmiot !== undefined)
        {
            if(!gracze.rzeczy.includes(przedmiot))
            {
                gracze.rzeczy.push(przedmiot);
                tekstHTML("tekstRzecz", "Zebrano " + przedmiot);
            }
        }
    }
    else
    {
        tekstHTML("tekstRzecz", "Dlaczego marnujesz tak cenną dla ukończenia tej gry energię? Przestań.");
    }
    gracze.energia--;
    rozejrzyj();
}
function przywrocZasilanie():void 
{
    if(gracze.pokojID === 2)
    {
        if(gracze.rzeczy.includes("bezpiecznik"))
        {
            gracze.swiatlo = true;
            tekstHTML("tekstAkcja", "Włączono zasilanie do drzwi wyjściowych!")
        }
        else
        {
            tekstHTML("tekstAkcja", "Nie masz bezpiecznika. Poszukaj go dobrze.");
        }
    }
    else
    {
        tekstHTML("tekstAkcja", "Nie masz nawet gdzie włożyć ten bezpiecznik.")
    }

    gracze.energia--;
    rozejrzyj();
}
function Otworzdrzwi():void
{
    if(gracze.swiatlo == true && gracze.rzeczy.includes("karta"))
    {
        alert("HURRA! Gratulację ukończenia tej jakże banalnej gry! Jeżeli chcesz spróbować jeszcze raz, wpisz startGry.");
        gracze.status = "wygrana";
    }
}
startGry();
pomoc();