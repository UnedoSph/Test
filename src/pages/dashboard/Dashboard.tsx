import { Grid } from '@mui/material';
import ReminderTable from 'components/sections/dashboard/ReminderTable';
import Statistics from 'components/sections/dashboard/statistics/Statistics';
import Factors from 'components/sections/dashboard/factors/Factors';
import { factors } from 'data/dashboard/factors';

const Dashboard = () => {
  return (
    <Grid container rowGap={3.75}>
      <Grid item xs={12}>
        <Factors factors={factors} />
      </Grid>

      <Grid item xs={12}>
        <Statistics />
      </Grid>

      <Grid item xs={12}>
        <ReminderTable />
      </Grid>
    </Grid>
  );
};

export default Dashboard;
