"use client";

import { useState, type ReactNode } from "react";
import { Papper } from "@/components/ui/Papper";
import { Fack } from "@/components/ui/Fack";
import { Rost } from "@/components/ui/Rost";
import { Beslut } from "@/components/ui/Beslut";
import { Pill } from "@/components/ui/Pill";
import { TextField } from "@/components/ui/TextField";
import { Checkbox } from "@/components/ui/Checkbox";
import { RadioRow } from "@/components/ui/RadioRow";
import { Dialog } from "@/components/ui/Dialog";

function Sektion({ titel, children }: { titel: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-[11px] font-medium uppercase tracking-[2px] text-terra">
        {titel}
      </h2>
      <div className="flex flex-col gap-3">{children}</div>
    </section>
  );
}

export default function DemoPage() {
  const [dialogOppen, setDialogOppen] = useState(false);

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-5 py-8">
      <header className="flex flex-col gap-1">
        <h1 className="font-fraunces text-2xl text-mork">Grammatik — demo</h1>
        <p className="text-sm text-text-svag">
          De fem ytrollerna och grundkomponenterna, sida vid sida. Se docs/BYGGREGLER.md.
        </p>
      </header>

      <Sektion titel="Papper">
        <Papper>
          <p className="font-fraunces text-lg text-mork">Bekräftad åtgärd</p>
          <p className="text-sm text-text-svag">Heldragen ram — bekräftat.</p>
        </Papper>
        <Papper variant="streckad">
          <p className="font-fraunces text-lg text-mork">Föreslagen åtgärd</p>
          <p className="text-sm text-text-svag">Streckad ram — inte bekräftat än.</p>
        </Papper>
      </Sektion>

      <Sektion titel="Fack">
        <Fack>
          <span className="text-sm font-medium text-text">Kök</span>
          <span className="ml-auto text-sm text-text-svag">2 åtgärder</span>
        </Fack>
        <Fack variant="streckad">
          <span className="text-sm font-medium text-text">Nytt förslag</span>
          <span className="ml-auto text-sm text-text-svag">väntar</span>
        </Fack>
      </Sektion>

      <Sektion titel="Röst">
        <Rost>
          <p className="font-fraunces text-lg">Husplanen föreslår</p>
          <p className="text-sm text-gron-ljus">Mörk yta — appen talar.</p>
        </Rost>
      </Sektion>

      <Sektion titel="Beslut">
        <div className="flex gap-3">
          <Beslut variant="primar">Lägg i planen</Beslut>
          <Beslut variant="sekundar">Ändra</Beslut>
        </div>
      </Sektion>

      <Sektion titel="Pill">
        <div className="flex flex-wrap items-center gap-2">
          <Pill variant="neutral">4</Pill>
          <Pill variant="outline">Prio 3</Pill>
          <Pill variant="outline-gron">Garanti till 2027</Pill>
          <Pill variant="fylld-gron">Villa</Pill>
        </div>
      </Sektion>

      <Sektion titel="Textfält">
        <TextField
          label="Namn"
          placeholder="Kalla det vad ni kallar det hemma"
          hint="Kalla det vad ni kallar det hemma."
        />
      </Sektion>

      <Sektion titel="Kryssruta">
        <fieldset className="flex flex-col gap-1">
          <legend className="mb-1 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
            Förarbete
          </legend>
          <Checkbox label="Stäng av vattnet" defaultChecked />
          <Checkbox label="Köp nya packningar" />
        </fieldset>
      </Sektion>

      <Sektion titel="Radiorad">
        <fieldset className="flex flex-col gap-1">
          <legend className="mb-1 text-[11px] font-medium uppercase tracking-[1.5px] text-text-svag">
            Bor ni flera här?
          </legend>
          <RadioRow
            name="demo-bor"
            label="Bara jag"
            description="Ingen tilldelning, inga notiser till någon annan."
            defaultChecked
          />
          <RadioRow
            name="demo-bor"
            label="Vi är flera"
            description="Ni delar planen. Alla kan lägga till, ändra och bocka av, och ni ser vem som gör vad."
          />
        </fieldset>
      </Sektion>

      <Sektion titel="Dialog">
        <Beslut variant="sekundar" onClick={() => setDialogOppen(true)}>
          Öppna dialog
        </Beslut>
        <Dialog open={dialogOppen} onClose={() => setDialogOppen(false)} title="Lägg till i Tidslinjen?">
          <p className="mb-4 text-sm text-text">
            Om du fyller i det nu har ni det kvar när garantin ska användas.
          </p>
          <div className="flex flex-col gap-2">
            <Beslut variant="primar" onClick={() => setDialogOppen(false)}>
              Spara i Tidslinjen
            </Beslut>
            <Beslut variant="sekundar" onClick={() => setDialogOppen(false)}>
              Hoppa över — bara markera klart
            </Beslut>
          </div>
        </Dialog>
      </Sektion>
    </main>
  );
}
