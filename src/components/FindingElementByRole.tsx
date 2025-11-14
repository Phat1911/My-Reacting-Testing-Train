const FindingElementByRole = () => {
    return (
        <div>
            <a href="/">Hello</a>       
            <button>button</button>
            <footer>Content info 413</footer>
            <h1>hi!</h1> 
            <p>What</p> {/** don't have */}
            <img src="" alt="hello" /> {/* must have alt="..." */}
            <input type="number" /> {/** must type="number" */}
            <ul>List</ul>
            <li>List item</li>
        </div>
    )
}

export default FindingElementByRole