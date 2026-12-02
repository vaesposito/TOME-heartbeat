import { gateNear, startRace, stepRace } from "../medal-race";

function run(name: string, jump: boolean) {
  let state = startRace(name);
  while (!state.done && state.tick < 400) {
    const hop = jump && state.you.down === 0 && state.you.y <= 0 && gateNear(state.you.progress);
    state = stepRace(state, hop);
  }
  return state;
}

describe("a race for a shared medal", () => {
  it("lets a jump clear the gates, and a missed jump lose them", () => {
    expect(run("Priya Raman", true).winner).toBe("you");
    expect(run("Priya Raman", false).winner).toBe("them");
  });

  it("gives the other runner two gates they do not jump", () => {
    expect(startRace("Priya Raman").skip).toHaveLength(2);
  });
});
