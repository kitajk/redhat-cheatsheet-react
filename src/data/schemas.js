import lvmArchitecture from '../assets/lvm-architecture.png'
import selinuxWorkflow from '../assets/selinux-workflow.png'

const schemas = [
    {
        id: 'lvm',
        image: lvmArchitecture,
        alt: 'Oficjalny schemat komponentów LVM pokazujący podział na Physical Volumes, Volume Group oraz Logical Volumes',
        caption: 'Rys. 1. Elementy LVM (Źródło: Red Hat Enterprise Linux 9 Documentation).',
        title: 'Warstwy abstrakcji w LVM',
        description: [
            'Fizyczne dyski lub partycje (',
            { type: 'em', text: 'Physical Volumes' },
            ') są łączone w jedną wspólną pulę pamięci (',
            { type: 'em', text: 'Volume Group' },
            '), z której następnie wydziela się wolumeny logiczne (',
            { type: 'em', text: 'Logical Volumes' },
            ') pod systemy plików XFS lub ext4.',
        ],
    },
    {
        id: 'selinux',
        image: selinuxWorkflow,
        alt: 'Schemat izolacji procesów Apache oraz MariaDB za pomocą polityk bezpieczeństwa SELinux',
        caption: 'Rys. 2. Przykład izolacji Apache oraz MariaDB przez SELinux (Źródło: Red Hat Enterprise Linux 9 Documentation).',
        title: 'Izolacja procesów i domen SELinux',
        description: [
            'Polityki SELinux zamykają usługi w osobnych domenach. Nawet jeśli proces serwera Apache zostanie przejęty przez złośliwy skrypt, SELinux zablokuje mu dostęp do katalogu ',
            { type: 'code', text: '/tmp' },
            ' oraz plików bazy danych MariaDB.',
        ],
    },
]

export default schemas
