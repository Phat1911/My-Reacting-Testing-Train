import { render, screen } from "@testing-library/react";
import HelloWorld from "../../src/components/HelloWorld";

describe("Hello World components", () => {
    it("should render a hello world component", () => {
        render(<HelloWorld />);
        expect(screen.getByText("Hello World!")).toBeInTheDocument();
    })
})