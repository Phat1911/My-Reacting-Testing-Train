const GetAllByQueries = () => {
    return (
        <div>
            <label htmlFor="input1">Label for input 1</label>
            <input placeholder="Enter text here" type="text" id="input1" value="Default Value" disabled />
            
            <label htmlFor="input2">Label for input 2</label>
            <input placeholder="Another Placeholder" type="text" id="input2" value="Default Value" disabled />

            <input type="text" placeholder="Enter Something" />
            <input type="text" placeholder="Enter Something Else" />

            <p>This is a paragraph with some text content.</p>
            <p>This is a paragraph with some text content.</p>

            <input value="Some display value" />
            <input value='Another display value' />

            <img src="image1.png" alt="A simple image" />
            <img src="image2.png" alt="Another simple image" />

            <div title="This is a div with title attribute">Div content with title attribute</div>
            <div title="Another div with title attribute">Another div content</div>

            <button role="button" aria-label="This is a button">Disabled button 1</button>
            <button role="button" aria-label="This is a button 2">Disabled button 2</button>

            <div data-testid='custom-test-id-1'>This div has test id 1.</div>
            <div data-testid='custom-test-id-2'>This div has test id 2.</div>
        </div>
    )
}

export default GetAllByQueries