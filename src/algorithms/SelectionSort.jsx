import Swap from '../helpers/Swap'
import Highlight from '../helpers/Highlight'

const SelectionSort = async ({ data, setData }) => {
    let length = data.length
    for (let i = 0; i < length - 1; ++i) {
        let minIndex = i
        for (let j = i + 1; j < length; ++j) {
            await Highlight({ nodes: [minIndex, j], data, setData })

            if (data[j].num < data[minIndex].num) {
                minIndex = j
            }
        }
        if (minIndex !== i) {
            Swap(i, minIndex, data)
            setData([...data])
        }
    }
}

export default SelectionSort
