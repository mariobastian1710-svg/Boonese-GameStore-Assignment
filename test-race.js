async function runRaceTest() {
  const requests = Array.from({ length: 10 }, (_, idx) =>
    fetch('http://localhost:3000/games/1/purchase', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: (idx % 3) + 1 }),
    }).then(async (res) => ({
      status: res.status,
      body: await res.json(),
    })),
  );

  const results = await Promise.all(requests);
  const success = results.filter((r) => r.status === 201);
  const failed = results.filter((r) => r.status !== 201);

  console.log('Sukses (201):', success.length);
  console.log('Ditolak/Gagal:', failed.length);
  console.log('Key yang terjual:', success.map((s) => s.body.keyCode));
}

runRaceTest();