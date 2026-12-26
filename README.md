# Digital lab trainer

A digital IC trainer kit that runs on your phone or computer. Fit 74-series ICs, plug in patch cords, flip the switches and watch the LEDs. It was made for the 25ECL33 Digital Electronic Circuits Lab and its DT-2026 kit, and it works for any other digital lab too.

![A full adder wired on the trainer](docs/board.jpg)

## Use it

| On | How |
|---|---|
| Any browser | Open **[sakalakavalavan.github.io/digital-lab-trainer](https://sakalakavalavan.github.io/digital-lab-trainer/)** |
| iPhone and iPad | Open the same page in Safari, tap **Share**, then **Add to Home Screen**. It opens like an app and works without internet. |
| Android | Download **[Digital-Lab-Trainer.apk](https://github.com/SakalakaValavan/digital-lab-trainer/releases/latest/download/Digital-Lab-Trainer.apk)** on your phone and open it. Android asks once whether your browser may install apps: allow it. |
| Windows 10 and 11 | Download **[Digital-Lab-Trainer.exe](https://github.com/SakalakaValavan/digital-lab-trainer/releases/latest/download/Digital-Lab-Trainer.exe)** and open it. Nothing is installed. Windows does not know the file, so it may warn you: press **More info**, then **Run anyway**. |

The apps hold everything, the films too, so they never need the internet. Nobody collects anything: there is no account, and your work stays on your device.

## What it can do

- **Guides** for 77 circuits: where each IC goes, every cord from post to post, and the truth table to check at the end. **Build all** wires a circuit in one click.
- **Films** in which a teacher explains each circuit, connects it and asks viva questions.
- **Learn**: a live diagram you can click, why the circuit works, K-maps, and a list to find the fault when it does not work in the lab.
- **Exam prep**: pick a slip, build two circuits from memory against the clock.
- **Free lab**: 61 ICs and an empty board. It draws your circuit, explains it and works out the truth table.
- **My experiments**: save any circuit as your own experiment, with names, notes and a right answer, and practise it from an empty board.

<img src="docs/phone.jpg" width="300" alt="The trainer on a phone">

## An experiment that is not in here

1. Open **My experiments**, type a name and press **New experiment**.
2. Fit the ICs and plug in the cords. Give the switches and LEDs the names from your manual.
3. Keep the right answer. Take the truth table from your board, record a clocked circuit step by step, or type the table from your manual.
4. Press **Practice**. The board is empty, and **Check my board** compares what you build with the right answer.

If your lab uses an IC that is not on the shelf, press **Make an IC**: say what each pin is and write a formula for each output, like `A.B + C'`. Outputs can also change at a clock, with a clear.

**Share** turns an experiment into a code that you can send in a message. **Back up everything** makes one file with all your experiments and ICs. They are saved only on your device, so make a backup before you change phones or clear your browser.

## How sure is it?

Every circuit is run through its whole truth table, on two simulators that were written separately. The second one was made only from the datasheets of the ICs. Every wire of every circuit is removed in turn to make sure the checker notices. The wiring follows what worked on the college kit, then the lab videos, then the printed manual.

It is still a simulator. A loose cord, a dead LED or a broken IC can stop a circuit that is right, so learn the fault-finding list as well.

## Whose work is this?

© 2026 SakalakaValavan. All rights reserved. The trainer is free to use for studying, and you are welcome to share the link. Please do not copy, change or re-upload it. The full terms are in [LICENSE](LICENSE). The code is not public.

The letters are [Archivo](https://github.com/Omnibus-Type/Archivo) under the SIL Open Font License. The Windows app contains Microsoft's WebView2 loader. The teacher's voice is made with Microsoft's read-aloud service.
