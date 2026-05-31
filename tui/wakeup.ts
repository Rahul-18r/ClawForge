import {select , isCancel} from "@clack/prompts";
import chalk from "chalk"
import figlet from "figlet";
import { runCliMode } from "../modes/cli";
import { runTelegramMode } from "../modes/telegram";

const BANNER_FONT = 'ANSI Shadow';
const BANNER_START = { red: 255, green: 95, blue: 104 };
const BANNER_END = { red: 84, green: 208, blue: 201 };

function blendChannel(start: number, end: number, t: number): number {
    return Math.round(start + (end - start) * t);
}

function colorizeBannerLine(line: string): string {
    const visibleChars = line.replace(/\s/g, "").length;
    if (visibleChars === 0) return line;

    let index = 0;
    let output = "";

    for (const char of line) {
        if (/\s/.test(char)) {
            output += char;
            continue;
        }

        const t = visibleChars === 1 ? 0 : index / (visibleChars - 1);
        const red = blendChannel(BANNER_START.red, BANNER_END.red, t);
        const green = blendChannel(BANNER_START.green, BANNER_END.green, t);
        const blue = blendChannel(BANNER_START.blue, BANNER_END.blue, t);

        output += chalk.rgb(red, green, blue).bold(char);
        index += 1;
    }

    return output;
}

function printBanner(ascii: string) {
  const bannerLines = ascii.replace(/\s+$/, '').split('\n');

  for (const line of bannerLines) {
        console.log(colorizeBannerLine(line));
  }
  console.log();
}



export async function runWakeup() {
    let ascii:string;
    try {
        ascii = figlet.textSync("ClawForge" , {font:BANNER_FONT})
    } catch (error) {
        ascii = figlet.textSync("ClawForge" , {font:"Standard"})
    }

    printBanner(ascii)

    const mode = await select({
        message:"Which mode you want to proceed with?",
        options:[
            {value:"cli" , label:"CLI"},
            {value:"telegram" , label:"Telegram"},
            {value:"exit" , label:"Exit"}
        ]
    });

    if(isCancel(mode || mode === "exit")){
        console.log(chalk.dim('\n Goodbye. \n'));
        return;
    }

    if(mode === "cli"){
        await runCliMode()
    }
    else if(mode === "telegram"){
        await runTelegramMode()
    }
}