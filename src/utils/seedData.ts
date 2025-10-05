export function seedMockData() {
  const musicians = [
    // Banda 1
    { id: '1', name: 'Ibrahim Zeidan', instruments: ['Violão', 'Vocal'], contact: 'ibrahim@email.com', availability: 'Ambos', status: 'Disponível', bands: ['1'], photo: '', favorite: true, createdAt: Date.now() },
    { id: '2', name: 'Fernanda Nascimento', instruments: ['Vocal'], contact: 'fernanda@email.com', availability: 'Ambos', status: 'Disponível', bands: ['1'], photo: '', favorite: true, createdAt: Date.now() },
    { id: '3', name: 'Flávia Gensen', instruments: ['Vocal'], contact: 'flavia@email.com', availability: 'Domingos', status: 'Disponível', bands: ['1'], photo: '', favorite: false, createdAt: Date.now() },
    { id: '4', name: 'Bia Rocco', instruments: ['Bateria'], contact: 'biarocco@email.com', availability: 'Domingos', status: 'Disponível', bands: ['1'], photo: '', favorite: false, createdAt: Date.now() },
    { id: '5', name: 'João Pedro', instruments: ['Baixo'], contact: 'joaopedro@email.com', availability: 'Domingos', status: 'Disponível', bands: ['1'], photo: '', favorite: false, createdAt: Date.now() },
    { id: '6', name: 'Rafa Angerami', instruments: ['Guitarra'], contact: 'rafa@email.com', availability: 'Domingos', status: 'Disponível', bands: ['1', '3'], photo: '', favorite: false, createdAt: Date.now() },
    
    // Banda 2
    { id: '7', name: 'Júnior Manoel', instruments: ['Violão', 'Vocal'], contact: 'junior@email.com', availability: 'Ambos', status: 'Disponível', bands: ['2'], photo: '', favorite: true, createdAt: Date.now() },
    { id: '8', name: 'Adriana Veras', instruments: ['Vocal'], contact: 'dri@email.com', availability: 'Ambos', status: 'Disponível', bands: ['2'], photo: '', favorite: true, createdAt: Date.now() },
    { id: '9', name: 'Andreia Latanza', instruments: ['Vocal'], contact: 'andreia@email.com', availability: 'Domingos', status: 'Disponível', bands: ['2'], photo: '', favorite: false, createdAt: Date.now() },
    { id: '10', name: 'Daniel Furian', instruments: ['Bateria'], contact: 'daniel@email.com', availability: 'Domingos', status: 'Disponível', bands: ['2'], photo: '', favorite: false, createdAt: Date.now() },
    { id: '11', name: 'Diego Santos', instruments: ['Baixo'], contact: 'diego@email.com', availability: 'Domingos', status: 'Disponível', bands: ['2'], photo: '', favorite: false, createdAt: Date.now() },
    { id: '12', name: 'Everton Reis', instruments: ['Guitarra'], contact: 'everton@email.com', availability: 'Domingos', status: 'Disponível', bands: ['2', '3'], photo: '', favorite: false, createdAt: Date.now() },
    
    // Banda 3
    { id: '13', name: 'Luiz Henrique', instruments: ['Teclado', 'Vocal'], contact: 'luiz@email.com', availability: 'Ambos', status: 'Disponível', bands: ['3'], photo: '', favorite: true, createdAt: Date.now() },
    { id: '14', name: 'Bia Brecco', instruments: ['Vocal'], contact: 'biabrecco@email.com', availability: 'Ambos', status: 'Disponível', bands: ['3'], photo: '', favorite: true, createdAt: Date.now() },
    { id: '15', name: 'Vitória', instruments: ['Vocal'], contact: 'vitoria@email.com', availability: 'Domingos', status: 'Disponível', bands: ['3'], photo: '', favorite: false, createdAt: Date.now() },
    { id: '16', name: 'Fabrício', instruments: ['Bateria'], contact: 'fabricio@email.com', availability: 'Domingos', status: 'Disponível', bands: ['3'], photo: '', favorite: false, createdAt: Date.now() },
    { id: '17', name: 'Charles Kono', instruments: ['Baixo'], contact: 'charles@email.com', availability: 'Domingos', status: 'Disponível', bands: ['3'], photo: '', favorite: false, createdAt: Date.now() },
    { id: '18', name: 'TT', instruments: ['Violão'], contact: 'tt@email.com', availability: 'Domingos', status: 'Disponível', bands: ['3'], photo: '', favorite: false, createdAt: Date.now() },
    
    // Banda 4
    { id: '19', name: 'Elder Rodrigues', instruments: ['Violão', 'Vocal'], contact: 'elder@email.com', availability: 'Ambos', status: 'Disponível', bands: ['4'], photo: '', favorite: true, createdAt: Date.now() },
    { id: '20', name: 'Elaine Zeidan', instruments: ['Vocal'], contact: 'elaine@email.com', availability: 'Ambos', status: 'Disponível', bands: ['4'], photo: '', favorite: true, createdAt: Date.now() },
    { id: '21', name: 'Nicole Evaristo', instruments: ['Vocal'], contact: 'nicole@email.com', availability: 'Domingos', status: 'Disponível', bands: ['4'], photo: '', favorite: false, createdAt: Date.now() },
    { id: '22', name: 'Elias Zeidan', instruments: ['Bateria'], contact: 'elias@email.com', availability: 'Domingos', status: 'Disponível', bands: ['4'], photo: '', favorite: false, createdAt: Date.now() },
    { id: '23', name: 'Sergio Kocerginsky', instruments: ['Baixo'], contact: 'sergio@email.com', availability: 'Domingos', status: 'Disponível', bands: ['4'], photo: '', favorite: false, createdAt: Date.now() },
    { id: '24', name: 'André Tozzi', instruments: ['Teclado'], contact: 'andre@email.com', availability: 'Domingos', status: 'Disponível', bands: ['4'], photo: '', favorite: false, createdAt: Date.now() },
    { id: '25', name: 'Convidado', instruments: ['Guitarra'], contact: '', availability: 'Domingos', status: 'Em Avaliação', bands: ['4'], photo: '', favorite: false, createdAt: Date.now() },
  ];

  // Bandas
  const bands = [
    { id: '1', name: 'Banda 1 - Ibrahim e Fernanda', leader: 'Ibrahim Zeidan', musicianIds: ['1', '2', '3', '4', '5', '6'], cultos: ['Culto da Família'], createdAt: Date.now() },
    { id: '2', name: 'Banda 2 - Dri e Junior', leader: 'Júnior Manoel', musicianIds: ['7', '8', '9', '10', '11', '12'], cultos: ['Culto da Família'], createdAt: Date.now() },
    { id: '3', name: 'Banda 3 - Luiz e Bia Brecco', leader: 'Luiz Henrique', musicianIds: ['13', '14', '15', '16', '17', '18', '12'], cultos: ['Culto da Família'], createdAt: Date.now() },
    { id: '4', name: 'Banda 4 - Elder e Elaine', leader: 'Elder Rodrigues', musicianIds: ['19', '20', '21', '22', '23', '24', '25'], cultos: ['Culto da Família'], createdAt: Date.now() },
  ];

  // Cultos
  const cultos = ['Vila Jovem', 'Domingo', 'Culto da Família'];

  // Músicas (se não existir)
  const existingSongs = localStorage.getItem('church-songs');
  if (!existingSongs) {
    const songs = [
      { id: '1', title: 'Reckless Love', artist: 'Cory Asbury', key: 'C', bpm: 68, timeSignature: '4/4', lyrics: '[Intro]\nC  G  Am  F\n\n[Verso 1]\nC\nAntes de eu falar\nG\nTu cantavas sobre mim\nAm\nTu tens sido tão\nF\nTão bom pra mim', link: '', favorite: true },
      { id: '2', title: 'Oceans', artist: 'Hillsong United', key: 'D', bpm: 72, timeSignature: '4/4', lyrics: '[Intro]\nD  A  Bm  G\n\n[Verso 1]\nD\nTu me chamas sobre as águas\nA\nOnde os meus pés podem falhar', link: '', favorite: true },
      { id: '3', title: 'Goodness of God', artist: 'Bethel Music', key: 'G', bpm: 120, timeSignature: '4/4', lyrics: '[Intro]\nG  C  Em  D\n\n[Verso 1]\nG\nEu Te amo Senhor\nC\nTua graça nunca falha', link: '', favorite: false },
      { id: '4', title: 'Way Maker', artist: 'Sinach', key: 'A', bpm: 136, timeSignature: '4/4', lyrics: '[Intro]\nA  E  F#m  D\n\n[Verso 1]\nA\nTu estás aqui\nE\nMovendo entre nós', link: '', favorite: true },
      { id: '5', title: 'What a Beautiful Name', artist: 'Hillsong Worship', key: 'E', bpm: 68, timeSignature: '4/4', lyrics: '[Intro]\nE  B  C#m  A\n\n[Verso 1]\nE\nTu eras a Palavra no princípio\nB\nUm com Deus o Altíssimo', link: '', favorite: false },
    ];
    localStorage.setItem('church-songs', JSON.stringify(songs));
  }

  // Gerar escalas para o ano todo (2025) - Sábados e Domingos
  const scales = [];
  const bandsData = [
    { id: '1', name: 'Banda 1 - Ibrahim e Fernanda' },
    { id: '2', name: 'Banda 2 - Dri e Junior' },
    { id: '3', name: 'Banda 3 - Luiz e Bia Brecco' },
    { id: '4', name: 'Banda 4 - Elder e Elaine' },
  ];
  
  let scaleId = 1;
  let bandIndex = 0;
  
  for (let month = 0; month < 12; month++) {
    const year = 2025;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dayOfWeek = date.getDay();
      
      // 0 = Domingo, 6 = Sábado
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        const band = bandsData[bandIndex % 4];
        const culto = dayOfWeek === 6 ? 'Vila Jovem' : 'Culto da Família';
        const dateStr = date.toISOString().split('T')[0];
        
        // Calcular semana do mês
        const weekOfMonth = Math.ceil(day / 7);
        const weekLabel = `${weekOfMonth}º sem`;
        
        scales.push({
          id: scaleId++,
          bandId: band.id,
          bandName: band.name,
          culto: culto,
          date: dateStr,
          week: weekLabel,
          repertoire: ['1', '2', '3']
        });
        
        bandIndex++;
      }
    }
  }

  // Sempre sobrescrever para garantir estrutura correta
  localStorage.setItem('church-musicians', JSON.stringify(musicians));
  localStorage.setItem('church-bands-list', JSON.stringify(bands));
  localStorage.setItem('church-cultos', JSON.stringify(cultos));
  localStorage.setItem('church-scales', JSON.stringify(scales));

  console.log('✅ Dados mockados carregados:', {
    musicians: musicians.length,
    bands: bands.length,
    scales: scales.length,
    musiciansData: musicians
  });
}
