
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

import Box from '@mui/material/Box';


export default function Prayer({img, name, time}) {
  return (
    <Box  sx={{ flexGrow: 2 }} >
     
          <Card style={{marginRight: "22px"}} sx={{ maxWidth: 180, maxHeight: 185 }}>
            <CardActionArea>
              <CardMedia
                component="img"
                height="140"
                image={img}
              />

              <CardContent style={{ display: "flex", alignItems: 'center', justifyContent: 'center', gap: '10px',position: 'relative', top: '-6px', backgroundColor:'black',maxHeight:"20px" }}>
                <h1   style={{position:"relative", top:'-5px',fontSize:"23px"}}>
                 {name}
                </h1>
                <h2 >
                  |
                </h2>
                <h3 style={{ color: '#555',fontSize:"20px" }} component="div">
                 {time}
                </h3>
              </CardContent>
            </CardActionArea>
          </Card>
        

   
    </Box>
  );
}
