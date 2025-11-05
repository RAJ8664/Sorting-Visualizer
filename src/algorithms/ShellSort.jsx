import Swap from '../helpers/Swap'
import Highlight from '../helpers/Highlight'

const ShellSort = async ({ data, setData }) => {
    let n = data.length
    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
        for (let i = gap; i < n; i++) {
            let temp = data[i]
            let j = i
            while (j >= gap && data[j - gap].num > temp.num) {
                await Highlight({ nodes: [j, j - gap], data, setData })
                data[j] = data[j - gap]
                j -= gap
                setData([...data])
            }
            data[j] = temp
            setData([...data])
        }
    }
}

export default ShellSort
