import {render, screen} from '@testing-library/react';
import FindByQueries from '../../src/components/FindByQueries';

describe("findByQueries", () => {
    it("finds an element by its text content", async () => {
        render(<FindByQueries />);
        // const headingElement = await screen.findByText(/FindBy Queries Test/i);
        const div = await screen.findByText(/everyone/i);
        expect(div).toBeInTheDocument();
    })
});

// it's also like getBy*, but it need to a timout, (default is 1s)