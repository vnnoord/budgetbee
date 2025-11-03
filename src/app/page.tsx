"use client";
import { useState } from "react";
import { supabase } from "../../supabaseClient";


export default function Home() {
  return (
    <main style={{ textAlign: 'center', padding: '50px' }}>
      <h1>Welkom bij BudgetBee 🐝</h1>
      <p>Je slimme dashboard voor vaste lasten.</p>
    </main>
  );
}

