import {render, screen} from "@testing-library/react";
import ProgrammingLanguageList from "../../src/components/ProgrammingLanguageList";

describe("This is a list of programming languages", () => {
    it("have no any PL", () => {
        render(<ProgrammingLanguageList languages={[]} />);
        const test = screen.getByText(/No/i);
        expect(test).toBeInTheDocument();
    })

    it("have at least 1 PL", () => {
        const lang: string[] = ["Java", "Python", "Go"];
        render(<ProgrammingLanguageList languages={lang} />);
        
        lang.map((language) => {
            expect(screen.getByText(language)).toBeInTheDocument();
        })
    })
})
