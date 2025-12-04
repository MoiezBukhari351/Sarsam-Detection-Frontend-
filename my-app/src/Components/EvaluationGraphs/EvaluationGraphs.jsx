import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import { Button } from 'react-bootstrap';

const EvaluationGraphs = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return <div>No data received.</div>;
  }

  const {
    comment,
    punctuality_score,
    knowledge_score,
    communication_score,
    personality_score,
    sarcasm_score,
    sentiments
  } = state;

  const sarcasmData = [
    {
      name: 'Sarcastic',
      value: sarcasm_score !== 0 ? sarcasm_score : 0,
    },
    {
      name: 'Non-Sarcastic',
      value: sarcasm_score === 0 ? 100 : 0,
    },
    {
      name: 'Neutral',
      value: 0,
    },
  ];

  const aspectData = [
    { name: 'Punctuality', value: punctuality_score > 0 ? 100 : 0 },
    { name: 'Knowledge', value: knowledge_score > 0 ? 100 : 0 },
    { name: 'Communication', value: communication_score > 0 ? 100 : 0 },
    { name: 'Personality', value: personality_score > 0 ? 100 : 0 },
  ];

  const sentimentData = [
    { name: 'Positive', value: sentiments === 'positive' ? 100 : 0 },
    { name: 'Negative', value: sentiments === 'negative' ? 100 : 0 },
    { name: 'Neutral', value: sentiments === 'neutral' ? 100 : 0 },
  ];

  return (
    <div className="container mt-4">
      <h2 className="text-center fw-bold">📊 Evaluation Results</h2>

      {/* Comment Section */}
      <div className="bg-primary text-white p-2 mt-4">
        <h4>Comment</h4>
      </div>
      <div className="p-3 shadow-sm border">
        <p>{comment}</p>
      </div>

      {/* Sarcasm Graph */}
      <div className="bg-primary text-white p-2 mt-4">
        <h4>Overall Remarks</h4>
      </div>
      <BarChart width={350} height={250} data={sarcasmData} className="mx-auto mt-3">
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis domain={[0, 100]} ticks={[0, 20, 40, 60, 80, 100]} />
        <Tooltip />
        <Legend />
        <Bar dataKey="value" fill="#00C6FF" />
      </BarChart>

      {/* Aspect Graph */}
      <div className="bg-primary text-white p-2 mt-4">
        <h4>Aspect</h4>
      </div>
      <BarChart width={350} height={250} data={aspectData} className="mx-auto mt-3">
        <XAxis dataKey="name" />
        <YAxis hide={true} />
        <Tooltip />
        <Bar dataKey="value" fill="#00C6FF" />
      </BarChart>

      {/* Sentiment Graph */}
      <div className="bg-primary text-white p-2 mt-4">
        <h4>Overall Sentiment</h4>
      </div>
      <BarChart width={350} height={250} data={sentimentData} className="mx-auto mt-3">
        <XAxis dataKey="name" />
        <YAxis hide={true} />
        <Tooltip />
        <Bar dataKey="value" fill="#00C6FF" />
      </BarChart>

      {/* Back Button */}
      <div className="text-center mt-4">
        <Button variant="primary" onClick={() => navigate(-1)}>Back</Button>
      </div>
    </div>
  );
};

export default EvaluationGraphs;
