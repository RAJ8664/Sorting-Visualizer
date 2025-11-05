import Swap from '../helpers/Swap'
import Highlight from '../helpers/Highlight'

const InsertionSort = async ({ data, setData }) => {
    let length = data.length
    for (let i = 1; i < length; ++i) {
        let j = i
        while (j > 0 && data[j - 1].num > data[j].num) {
            await Highlight({
                nodes: [j - 1, j],
                data: data,
                setData: setData,
            })

            Swap(j, j - 1, data)
            setData([...data])
            j--
        }
    }
}

export default InsertionSort
