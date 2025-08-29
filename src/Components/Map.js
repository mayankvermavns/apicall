function NameList() {
    const names = ['Shubham', 'Anjali', 'Ravi'];

    return (
        <ul>
            {names.map((name, index) => (
                <li key={index}>{name}</li>
            ))}
        </ul>
    );
}

export default NameList;