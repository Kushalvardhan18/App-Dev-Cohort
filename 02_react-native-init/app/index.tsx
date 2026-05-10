import { StyleSheet, Text, View,FlatList} from 'react-native'
import React from 'react'


const USERS =[
  {id:'1',name:"Alice Johnson",role:"Designer"},
  {id:'2',name:"Bob Smith",role:"Developer"},
  {id:'3',name:"Carol White",role:"Manager"},
  {id:'4',name:"David Brown",role:"Developer"},
  {id:'5',name:"Eve Davis",role:"Designer"},
]
const index = () => {
  return (
    <FlatList 
    data={USERS}
    keyExtractor={(item)=>item.id}
    renderItem={}
    />
  )
}

export default index

const styles = StyleSheet.create({})