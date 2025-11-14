import {render, screen} from "@testing-library/react";
import GetByQueries from "../../src/components/GetByQueries";

describe("GetByQueries", () => {
    it("Should find a button with text", () => {
        render(<GetByQueries />);
        const but = screen.getByText(/submit/i);
        expect(but).toBeInTheDocument();
    });

    it("Should find an input with placeholder text", () => {
        render(<GetByQueries />);
        const but = screen.getByPlaceholderText(/Enter/i);
        expect(but).toBeInTheDocument();
    });

    it("Should find an anchor tag with specific href", () => {
        render(<GetByQueries />);
        const link = screen.getByRole("link", {name: /visit/i}); 
        expect(link).toHaveAttribute('href', 'https://example.com');
    });

    it("Should find a div tag with test id", () => {
        render(<GetByQueries />);
        const div = screen.getByTestId('custom-element');
        expect(div).toBeInTheDocument();
    });

    it("Should find an element tag by its role", () => {
        render(<GetByQueries />);
        const button = screen.getByRole("button", {name: "submit"});
        expect(button).toBeInTheDocument();
    });

    it("Should find an button-cancel tag by its role", () => {
        render(<GetByQueries />);
        const button = screen.getByRole("button", {name: "cancel-button"});
        expect(button).toBeInTheDocument();
    });
    
    it("Should find an element tag by its role", () => {
        render(<GetByQueries />);
        const button = screen.getByRole("button", {name: "submit"});
        expect(button).toBeInTheDocument();
    });
});