/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const ANA360_APP_URL = '/assets/aistudio/ANA_360_-_______________________________41df2dbc.html';

export default function App() {
  return (
    <main className="w-screen h-screen m-0 p-0 overflow-hidden bg-[#FFF5F7]">
      <iframe
        src={ANA360_APP_URL}
        title="ANA 360 - Жүктілікті цифрлық сүйемелдеу"
        className="w-full h-full border-0 block"
        allow="microphone; clipboard-write; autoplay"
      />
    </main>
  );
}
