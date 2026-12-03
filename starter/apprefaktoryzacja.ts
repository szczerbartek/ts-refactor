export {};
// inicjowanie obiektów i zmiennych
const functions: Record<string, () => void> = 
{
    start, 
    collect,
    help,
    fixLight,
    openDoors
}
const maxEnergy : number = 20;
type things = "card" | "fuse";
type status = "ongoing" | "won" | "lost";

interface rooms
{
    name: string;
    description: string;
    things?: things;
}

interface Players
{
    roomID: number;
    energy: number;
    things: things[];

    power: boolean;
    status: status;
}
let player: Players;

const room: rooms[] =
[
    { name: "Reception", description: "You are looking around in the reception. It is not that tidy, but it is noticeable, that no one had cleaned this in a long while.", things: "card"},
    { name: "Warehouse", description: "You are in the warehouse. There are lots of boxes, cables, and other things you were not supposed to see.", things: "fuse"},
    { name: "Server Room", description: "This is Server Room. You are wondering where did your school got this much money from to fund really big server."},
    { name: "Exit", description: "You are in front of the exit door. It is locked shut, there is no way to open it by force."}
];

function tekstHTML(id: string, text: string): void
{
    document.getElementById(id)!.textContent = text;
}

function start(): void
{

        player = {roomID: 0, energy: maxEnergy, things: [], power: false, status: "ongoing"};
        alert("Let the game begin! Your goal is to exit the Server Room. Good Luck! ^^");
        look();
        lookThings();
}

function look(): void
{
    tekstHTML('tekstMapa', 'You are in: ' + room[player.roomID].name + ' | ' + room[player.roomID].description);
    tekstHTML('energia', "You have got " + player.energy + "/20 energy left");

    if(player.energy == 0)
    {
        alert("YOU LOST! You are stuck here until another person falls for the same trap..");
        player.status = "lost";
        alert("If you want to start again, type start.");
    }

    for (let p = 1; p <= 4; p++)
    {
        const value = document.getElementById("pokoj-"+p);
        value!.classList.remove("active");

        if(p - 1 == player.roomID)
        {
            value!.classList.add("active");
        }
    }
}

function help(): void
{
    let tekst: string = "";

    tekst += 'Available commands: start, help, collect, fixLight, openDoors';
    tekst += '\nThere are four rooms. Every movement to the next room costs one energy.';
    tekst += '\n In order to exit the server room, you need to restore the power and acquire the card';
    tekst += '\nEvery attempt of taking items costs one energy. Fixing the power outage without a specific item is not possible.';

    alert(tekst);
}

document.getElementById("left")!.addEventListener("click", (event) => {
    event.preventDefault();

    if(player.status == "ongoing")
    {
        let check: number = player.roomID - 1;
        if(check < 0)
        {
          tekstHTML('tekstAkcja', 'You have met a wall. The energy is not taken away.')
        }
        else
        {
            tekstHTML('tekstAkcja', "");
            player.roomID--;
            player.energy--;
        }
        look();
        lookThings();
    }
    else
    {
        alert("You cannot execute commands, because the game is finished. Type start to play it again.")
    }
});

document.getElementById("right")!.addEventListener("click", (event) => {
    event.preventDefault();
    if(player.status == "ongoing")
    {
        let check: number = player.roomID + 1;
        if(check > 3)
        {
            tekstHTML('tekstAkcja', 'You have met a wall. The energy is not taken away.')
        }
        else
        {
            tekstHTML('tekstAkcja', "");
            player.roomID++;
            player.energy--;
        }
        look();
        lookThings();
    }
    else
    {
        alert("You cannot execute commands, because the game is finished. Type start to play it again.")
    }
});

document.getElementById("potwierdzAkcja")!.addEventListener("click", (event) => {
    event.preventDefault();
    const inputValue = document.getElementById("akcja") as HTMLInputElement;
    const command = inputValue.value.trim();
    if(player.status == "ongoing")
    {

        if(command == '')
           {alert("Unable to execute the command. Reason: Null Value");}

        else if(functions[command])
            {functions[command]();}
        else
            {alert("Unable to execute the command. Reason: the command doesn't exist.");}

        inputValue.value = '';
    }
    else if(command == "start")
    {
        functions[command]();
    }
    else
    {
        alert("You cannot execute commands, because the game is finished. Type start to play it again.")
    }
})
function lookThings(): void
{
    const item = room[player.roomID].things;

    if(player.roomID === 0 || player.roomID === 1)
    {
        if(item !== undefined)
        {
            if(!player.things.includes(item))
            {
                tekstHTML("tekstRzecz", "There is " + item + " laying in this room. Collect it.")
            }
            else
            {
                tekstHTML("tekstRzecz", '');
            }
        }
    }
    else if(player.roomID === 2)
    {
        if(!player.things.includes("fuse"))
        {
            tekstHTML("tekstRzecz", "You see the light switch, but it's not working. Something's missing. Find the object to restore the issue.")
        }
        else
        {
            tekstHTML("tekstRzecz", "You have the object to fix the outage.");
        }
    }
    else if(player.roomID === 3)
    {
        if(player.power == false)
            tekstHTML("tekstRzecz", "It's so dark, that all you see is one ray of light through door slots. Find a way to bring back the power.")

        else if(player.power == true && !player.things.includes("card"))
            tekstHTML("tekstRzecz", "The doors are locked. You need an ID Card")

        else if(player.power == true && player.things.includes("card"))
            tekstHTML("tekstRzecz", "Everything is ready! All you need to do now is open the doors.")
    }
}

function collect():void
{
    const item = room[player.roomID].things;

    if(player.roomID === 0 || player.roomID === 1)
    {
        if(item !== undefined)
        {
            if(!player.things.includes(item))
            {
                player.things.push(item);
                tekstHTML("tekstRzecz", "Collected " + item);
            }
        }
    }
    else
    {
        tekstHTML("tekstRzecz", "Why do you waste this important energy? Stop it.");
    }
    player.energy--;
    look();
}
function fixLight():void 
{
    if(player.roomID === 2)
    {
        if(player.things.includes("fuse"))
        {
            player.power = true;
            tekstHTML("tekstAkcja", "The power has been restored!")
        }
        else
        {
            tekstHTML("tekstAkcja", "You don't have a fuse. Look for it");
        }
            player.energy--;
    }
    else
    {
        tekstHTML("tekstAkcja", "You're not in the right room.")
    }

    if(player.power == true)
    {
        tekstHTML("tekstAkcja", "Power has been already restored, unless you have a brand new light bulb.");
    }
    look();
}
function openDoors():void
{
    if(player.power == true && player.things.includes("card") && player.roomID == 3)
    {
        alert("HOORAY! Congratulations, you have escaped this floor. If you want to start again, put start.");
        player.status = "won";
    }
}
start();
help();