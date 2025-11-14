import {render, screen} from '@testing-library/react';
import GetAllByQUeries from '../../src/components/GetAllByQueries';

describe('GetAllByQueries', () => {
    it('Should render multiple elements that can be queries by various methods', () => {
        render(<GetAllByQUeries />);
        const inputGetByLabel = screen.getAllByLabelText(/label/i);
        expect(inputGetByLabel.length).toBeGreaterThan(1);

        inputGetByLabel.map((input) => {
            expect(input).toBeDisabled();
            expect(input).toBeInTheDocument();
        })

        const inputByPlaceHolder = screen.getAllByPlaceholderText(/enter something/i);
        inputByPlaceHolder.map((i) => expect(i).toBeInTheDocument());

        const inputByDisplayValue = screen.getAllByDisplayValue(/display value/i);
        inputByDisplayValue.map((i) => expect(i).toBeInTheDocument());

        const inputByAltValue = screen.getAllByAltText(/simple image/i);
        inputByAltValue.map((i) => expect(i).toBeInTheDocument());

        const inputByTitleValue = screen.getAllByTitle(/div with title attribute/i);
        inputByTitleValue.map((i) => expect(i).toBeInTheDocument());

        const inputByRole = screen.getAllByRole('button', {name: /this is a button/i});
        inputByRole.map((i) => expect(i).toBeInTheDocument());

        const inputByTestId = screen.getAllByTestId(/custom-test-id/i);
        inputByTestId.map((i) => expect(i).toBeInTheDocument()); 
    });
});