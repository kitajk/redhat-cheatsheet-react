const faq = [
    {
        id: 'fstab-test',
        question: 'Jak przetestować plik /etc/fstab przed restartem maszyny?',
        answer: [
            'Błędny wpis w ',
            { type: 'code', text: '/etc/fstab' },
            ' zatrzyma start systemu w trybie ',
            { type: 'em', text: 'emergency mode' },
            '. Po każdej edycji pliku należy wykonać polecenia ',
            { type: 'code', text: 'systemctl daemon-reload' },
            ' oraz ',
            { type: 'code', text: 'mount -a' },
            '. Jeśli polecenie nie zwróci błędu, konfiguracja jest poprawna.',
        ],
    },
    {
        id: 'xfs-shrink',
        question: 'Czy system plików XFS można zmniejszyć?',
        answer: [
            'Domyślnie w RHEL system plików ',
            { type: 'strong', text: 'XFS' },
            ' wspiera wyłącznie powiększanie. Zmniejszanie rozmiaru jest możliwe dla systemu plików ',
            { type: 'code', text: 'ext4' },
            '.',
        ],
    },
    {
        id: 'man-examples',
        question: 'Gdzie szukać przykładów składni, jeśli zapomnę parametrów polecenia na egzaminie?',
        answer: [
            'Korzystaj z podręcznika systemowego. Wpisz ',
            { type: 'code', text: 'man -k słowo_kluczowe' },
            ', a po otwarciu przewiń na sam dół (klawisz ',
            { type: 'code', text: 'G' },
            '), gdzie w sekcji ',
            { type: 'strong', text: 'EXAMPLES' },
            ' znajdują się gotowe wzorce komend (np. w ',
            { type: 'code', text: 'man semanage-fcontext' },
            ').',
        ],
    },
]

export default faq
