import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Typography from '@mui/material/Typography';
import { groupBy, sumBy } from 'lodash';
import type { TrainingWithCustomer } from '../types';
import { getTrainings } from '../personaltrainerapi';

type ActivityStatistic = {
    activity: string;
    minutes: number;
}

function TrainingStatistics() {
    const [statistics, setStatistics] = useState<ActivityStatistic[]>([]);

    const calculateStatistics = (trainings: TrainingWithCustomer[]): ActivityStatistic[] => {
        const trainingsByActivity = groupBy(trainings, 'activity');

        return Object.entries(trainingsByActivity).map(([activity, activityTrainings]) => ({
            activity: activity,
            minutes: sumBy(activityTrainings, 'duration'),
        }));
    }

    useEffect(() => {
        getTrainings()
            .then((data: TrainingWithCustomer[]) => setStatistics(calculateStatistics(data)))
            .catch(err => console.error(err));
    }, []);

    return (
        <>
            <Typography variant="h5" sx={{ mt: 2 }}>
                Training minutes by activity
            </Typography>
            <div style={{ width: '100%', height: 500, marginTop: 10 }}>
                <ResponsiveContainer>
                    <BarChart data={statistics}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="activity" />
                        <YAxis label={{ value: 'Duration (min)', angle: -90, position: 'insideLeft' }} />
                        <Tooltip />
                        <Bar dataKey="minutes" name="Minutes" fill="#1976d2" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </>
    );
}

export default TrainingStatistics;