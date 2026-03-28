function App() {
  return (
    <>
      {/* <h1>Font sizes</h1>
      <p className="text-sm">14px</p>
      <p className="text-base">16px</p>
      <p className="text-lg">18px</p>
      <p className="text-xl">20px</p>
      <p className="text-2xl">24px</p>
      <p className="text-3xl">30px</p>
      <p className="text-4xl">36px</p>
      <p className="text-5xl">48px</p>
      <p className="text-6xl">60px</p>
      <p className="text-7xl">72px</p>
      <p className="text-8xl">96px</p>
      <p className="text-9xl">128px</p> */}


      {/* <h1>Font weights</h1>
      <p className="font-thin">Thin</p>
      <p className="font-extralight">Extra Light</p>
      <p className="font-light">Light</p>
      <p className="font-normal">Normal</p>
      <p className="font-medium">Medium</p>
      <p className="font-semibold">Semi Bold</p>
      <p className="font-bold">Bold</p>
      <p className="font-extrabold">Extra Bold</p>
      <p className="font-black">Black</p> */}


      <h1>Text Colors: RED</h1>
      <div className="space-y-2 jusi">
        <p className="text-red-50">Red 50</p>
        <p className="text-red-100">Red 100</p>
        <p className="text-red-200">Red 200</p>
        <p className="text-red-300">Red 300</p>
        <p className="text-red-400">Red 400</p>
        <p className="text-red-500">Red 500</p>
        <p className="text-red-600">Red 600</p>
        <p className="text-red-700">Red 700</p>
        <p className="text-red-800">Red 800</p>
        <p className="text-red-900">Red 900</p>
      </div>

      {/* Abitrary Values */}
      <p className="text-[#f0606b]">Custom</p>


      bg-*       Background
      p-*        Padding
      m-*        Margin
      px-*       Padding X
      py-*       Padding Y
      mx-*       Margin X
      my-*       Margin Y
      w-*        Width
      h-*        Height
      max-w-*    Max Width
      max-h-*    Max Height
      min-w-*    Min Width
      min-h-*    Min Height

      hidden        display: none
      block         display: block
      inline-block  display: inline-block

      flex              display: flex
      inline-flex       display: inline-flex
      flex-row          flex-direction: row
      flex-col          flex-direction: column
      justify-start     justify-content: flex-start
      justify-end       justify-content: flex-end
      justify-center    justify-content: center
      justify-between   justify-content: space-between
      justify-around    justify-content: space-around
      justify-evenly    justify-content: space-evenly

      items-start       align-items: flex-start
      items-end         align-items: flex-end
      items-center      align-items: center
      items-baseline    align-items: baseline
      items-stretch     align-items: stretch
      
      grid          display: grid
      inline-grid   display: inline-grid
      gap-*         Gap
      space-x-*     Space X
      space-y-*     Space Y

      border-*      Border
      rounded-*     Border Radius

      shadow-*      Shadow

      uppercase     text-transform: uppercase
      lowercase     text-transform: lowercase
      capitalize    text-transform: capitalize
      normal-case   text-transform: none

    </>
  );
}

export default App;
