import React,{useState,useEffect} from "react"
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"
import { Container, TextField, Button, Typography, Card, CardContent, Grid } from "@mui/material"

function Home({shorts,setshorts}){
  const [url,seturl]=useState("")
  const [msg,setmsg]=useState("")

  function mkShort(){
    if(!url){setmsg("pls enter url");return}
    const sh = Math.random().toString(36).substring(2,7)
    const exp = new Date()
    exp.setMinutes(exp.getMinutes()+30) // expires after 30 min
    const newOne={full:url,short:sh,clk:0,crt:new Date().toLocaleString(),exp:exp.toISOString()}
    setshorts([...shorts,newOne])
    seturl("")
    setmsg("short url created")
  }

  function alive(){
    setmsg("i am alive")
  }

  return(
    <Container maxWidth="md" style={{marginTop:40}}>
      <Typography variant="h4" gutterBottom>URL Shortner</Typography>
      <Grid container spacing={2}>
        <Grid item xs={8}>
          <TextField fullWidth value={url} onChange={e=>seturl(e.target.value)} label="Enter URL"/>
        </Grid>
        <Grid item xs={4}>
          <Button variant="contained" color="primary" onClick={mkShort} style={{marginRight:10}}>Shorten</Button>
          <Button variant="outlined" onClick={alive}>Alive?</Button>
        </Grid>
      </Grid>
      <Typography color="secondary" style={{marginTop:10}}>{msg}</Typography>
      <Button component={Link} to="/stats" style={{marginTop:20}}>View Stats</Button>
    </Container>
  )
}

function Stats({shorts,setshorts}){
  function openShort(s){
    const upd=shorts.map(x=>{
      if(x.short===s){
        const now=new Date()
        if(new Date(x.exp) < now){
          alert("link expired")
        }else{
          x.clk+=1
          window.open(x.full,"_blank")
        }
      }
      return x
    })
    setshorts(upd)
  }

  return(
    <Container maxWidth="md" style={{marginTop:40}}>
      <Typography variant="h4" gutterBottom>Statistics</Typography>
      <Grid container spacing={2} style={{marginTop:10}}>
        {shorts.map((u,i)=>(
          <Grid item xs={12} key={i}>
            <Card>
              <CardContent>
                <Typography>Original: {u.full}</Typography>
                <Typography>
                  Short: <Link to="#" onClick={()=>openShort(u.short)}>
                    http://localhost:3000/{u.short}
                  </Link>
                </Typography>
                <Typography>Clicks: {u.clk}</Typography>
                <Typography>Created: {u.crt}</Typography>
                <Typography>Expires: {new Date(u.exp).toLocaleString()}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Button component={Link} to="/">Back</Button>
    </Container>
  )
}

function App(){
  const [shorts,setshorts]=useState([])

  useEffect(()=>{
    const d = localStorage.getItem("shorts")
    if(d){ setshorts(JSON.parse(d)) }
  },[])

  useEffect(()=>{
    localStorage.setItem("shorts",JSON.stringify(shorts))
  },[shorts])

  return(
    <Router>
      <Routes>
        <Route path="/" element={<Home shorts={shorts} setshorts={setshorts}/>}/>
        <Route path="/stats" element={<Stats shorts={shorts} setshorts={setshorts}/>}/>
      </Routes>
    </Router>
  )
}

export default App