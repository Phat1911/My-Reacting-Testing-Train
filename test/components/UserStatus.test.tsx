import {render, screen} from "@testing-library/react";
import UserStatus from '../../src/components/UserStatus';

describe('userStatus components', () => { 
    it('display a welcome message when an email is provided', () => {
        render(<UserStatus email="Phat@gmail.com" />);

        const welcomeMessage = screen.getByText(/welcome/i); // any text has word "welcome" (case-insensitive)
        expect(welcomeMessage).toBeInTheDocument();
    }); 

    it('display a welcome message when an email is not provided', () => {
        render(<UserStatus email="" />);

        const welcomeMessage = screen.getByText(/Sign up/i); // any text has word "welcome" (case-insensitive)
        expect(welcomeMessage).toBeInTheDocument();
    }); 
});