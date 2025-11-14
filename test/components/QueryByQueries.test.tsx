import {render, screen} from "@testing-library/react";
import QueryByQueries from "../../src/components/QueryByQueries";

describe("QueryByQUeries", () => {
    it("should query by text", () => {
        render(<QueryByQueries />);
        const p = screen.getByText("This is some paragraph text.");
        const p1 = screen.queryByText(" is some paragraph text.");
        expect(p).toBeInTheDocument();
        expect(p1).toBeNull();
    });
})
// queryBy* is also like getBy*, but when element isn't exit in the DOM, queryBy* will return Null
// instead throw an error like getBy*. We can use queryBy* to check the non-exitence of an element
// by toBeNull()