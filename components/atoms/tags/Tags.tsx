const Tags = ({name, bgColor}: {name: string; bgColor: string}) => {
    return (
        <div className={`px-2 py-0.5 text-center text-xs mx-1 rounded-3xl text-background-green ${bgColor} font-bold`}>
            {name}
        </div>
    )
}

export default Tags