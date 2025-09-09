function Home() {
    return (
        <>
            <div className="bg-red-500 flex justify-center">
                <div className='container grid grid-cols-2 text-white '>
                    <div className="flex flex-col gap-4 items-center justify-center py-4">
                        <h2 className='text-8xl dark:bg-gray-800'>
                            LOJA DE GAMES DO FUTURO!

                        </h2>
                        <p className='text-100xl font-bold dark:bg-gray-800'>
                            SEUS DESEJOS SÃO UMA ORDEM!
                        </p>

                    </div>

                    <div className="flex space-around">
                        <img
                            src="https://ik.imagekit.io/celefs8jt/Superman_Vol_5_1.jpg?updatedAt=1757424167575"
                            alt="Superman"
                            className='w-2/3'
                        />
                    </div>



                    <div className="flex center aspect-3/2">
                        <img
                            src="https://ik.imagekit.io/celefs8jt/going-to-a-local-comic-shop-today-never-read-a-superman-v0-xwfe8qsqskhb1.webp?updatedAt=1757424178397"
                            
                        />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home