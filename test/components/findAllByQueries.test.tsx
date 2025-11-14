import {render, screen} from '@testing-library/react';
import FindAllByQueries from '../../src/components/FindAllByQueries';

describe("Find All By Queries", async () => {
    beforeEach(() => render(<FindAllByQueries />));
    
    it("Find all by text content", async () => {
        const p = await screen.findAllByText(/Item \d/); // match Item with any number 0-9
        p?.map((para) => expect(para).toBeInTheDocument());
    });

    it("Find all by label text", async () => {
        const p = await screen.findAllByLabelText("click-me");
        p?.map((para) => expect(para).toBeInTheDocument());
    });
})