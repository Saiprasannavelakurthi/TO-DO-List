import React , {Component} from 'react'
import './counter.css'
class CC extends React.Component {

    constructor(){
        super()
        this.state = {
            count : 0
        }
    }

    add=()=>{
        this.setState({count : this.state.count + 1})
    }

    subract=()=>{
        this.setState({count : this.state.count - 1})
    }

    render() {
        return (
            <div>
                <h1>{this.state.count}</h1>
                <button onClick={this.add}>ADD</button>
                <button onClick={this.subract}>SUBRACT</button>
            </div>
        )
    }
}
export default CC


// import React,{Component} from 'react'
// class CC extends Component{
//     constructor(props){
//         super(props)
//         this.state={
//             count:0
//         }
//     }
//     render(){
//         return(
//             <div>
//                 <h1>this is class component</h1>
//                 <h2>{this.state.count}</h2>
//                 <button onClick={()=>this.setState({count:this.state.count+1})}>increment</button>
//                 <button onClick={()=>this.setState({count:this.state.count-1})}>decrement</button>
//             </div>
//         )
//     }
// }
// export default CC