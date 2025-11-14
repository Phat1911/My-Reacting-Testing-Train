import { render, screen } from "@testing-library/react";
import FindingElementByRole from "../../src/components/FindingElementByRole";

describe("FindingELementByRole", () => {
    it("should query the link element", () => {
        render(<FindingElementByRole />);
        expect(screen.getByRole('link')).toBeInTheDocument();
    });

    it("should query the button element", () => {
        render(<FindingElementByRole />);
        expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it("should query the footer element", () => {
        render(<FindingElementByRole />);
        expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });

    // it("should query the what element", () => {
    //     render(<FindingElementByRole />);
    //     expect(screen.getByRole('what')).toBeInTheDocument();
    // });

    it("should query the heading element", () => {
        render(<FindingElementByRole />);
        expect(screen.getByRole('heading')).toBeInTheDocument();
    });

    it("should query the img element", () => {
        render(<FindingElementByRole />);
        expect(screen.getByRole('img')).toBeInTheDocument();
    });

    it("should query the input-number element", () => {
        render(<FindingElementByRole />);
        expect(screen.getByRole('spinbutton')).toBeInTheDocument();
    });

    it("should query the ul element", () => {
        render(<FindingElementByRole />);
        expect(screen.getByRole('list')).toBeInTheDocument();
    });

    it("should query the li element", () => {
        render(<FindingElementByRole />);
        expect(screen.getByRole('listitem')).toBeInTheDocument();
    });
});

/*
    h1-h6: heading
    footer: contentinfo
    div, span, p, .... is have no
    a: link
    button: button

    all must follow the rules, what i write in FindElementByRole.tsx
*/