/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "MeshLib C++ Docs", "index.html", [
    [ "About", "../index.html", null ],
    [ "Live Demo", "^https://demo.meshlib.io/", null ],
    [ "Getting Started", "../InstallationGuide.html", [
      [ "Python", "../MeshLibPythonSetupGuide.html", null ],
      [ "C++", "../MeshLibCppSetupGuide.html", null ],
      [ "C#", "../MeshLibCSharpSetupGuide.html", null ],
      [ "C", "../MeshLibCSetupGuide.html", null ],
      [ "JavaScript", "../MeshLibJsSetupGuide.html", null ],
      [ "Rust", "../MeshLibRustSetupGuide.html", null ],
      [ "Java", "../MeshLibJavaSetupGuide.html", null ],
      [ "CMake", "../MeshLibCmakeSetupGuide.html", null ]
    ] ],
    [ "License", "../License.html", null ],
    [ "How to cite", "../Citation.html", null ],
    [ "Tutorials", "../Tutorials.html", [
      [ "Create First Plugin using C++", "../FirstPluginTutorial.html", null ],
      [ "Support Generator Tool using C++", "../SupportGeneratorTutorial.html", null ]
    ] ],
    [ "Examples", "../Examples.html", [
      [ "C++ Application Based on MeshLib", "../Examples.html#CppApplication", [
        [ "Application Based on MeshLib", "../BasedApplication.html", null ]
      ] ],
      [ "General Samples", "../Examples.html#GeneralExamples", [
        [ "Mesh Load and Save", "../ExampleMeshLoadSave.html", null ],
        [ "Export Raw Triangles", "../ExampleMeshExport.html", null ],
        [ "Mesh Modification", "../ExampleMeshModification.html", null ],
        [ "Mesh Boolean", "../ExampleMeshBoolean.html", null ],
        [ "Mesh Decimate", "../ExampleMeshDecimate.html", null ],
        [ "Mesh Offset", "../ExampleMeshOffset.html", null ],
        [ "Mesh Weighted Offset", "../ExampleMeshOffsetWeighted.html", null ],
        [ "Mesh Fill Hole", "../ExampleMeshFillHole.html", null ],
        [ "Mesh Stitch Holes", "../ExampleMeshStitchHole.html", null ],
        [ "Mesh Fix Degeneracies", "../ExampleMeshFixDegeneracies.html", null ],
        [ "Signed Distance", "../ExampleSignedDistance.html", null ],
        [ "Signed Distance Point To Mesh", "../ExampleSignedDistancePointToMesh.html", null ],
        [ "Signed Distances", "../ExampleSignedDistances.html", null ],
        [ "Global Registration", "../ExampleGlobalRegistration.html", null ],
        [ "Mesh ICP", "../ExampleMeshICP.html", null ],
        [ "Mesh Extrude", "../ExampleMeshExtrude.html", null ],
        [ "Mesh Free Form Deformation", "../ExampleFreeForm.html", null ],
        [ "Mesh Laplacian Deformation", "../ExampleLaplacian.html", null ],
        [ "Mesh Denoise", "../ExampleNoiseDenoise.html", null ],
        [ "Triangulation", "../ExampleTriangulation.html", null ],
        [ "Points to Mesh", "../ExamplePointsToMesh.html", null ],
        [ "Contour Triangulation", "../ExampleContourTriangulation.html", null ],
        [ "Terrain Triangulation", "../ExampleTerrainTriangulation.html", null ],
        [ "Fusion", "../ExampleFusion.html", null ],
        [ "Text to Mesh", "../ExampleMeshFromText.html", null ]
      ] ],
      [ "Collisions", "../Examples.html#Collisions", [
        [ "Detect Collisions", "../ExampleDetectCollisions.html", null ],
        [ "Detect Collisions Precise", "../ExampleDetectCollisionsPrecise.html", null ],
        [ "Detect Self-Intersections", "../ExampleDetectSelfIntersections.html", null ]
      ] ],
      [ "Python Specific Samples", "../Examples.html#PythonSpecificExamples", [
        [ "Viewer", "../ExampleViewer.html", null ],
        [ "Volume Rendering", "../ExampleViewerVolumeRender.html", null ],
        [ "Plotly Visualization", "../ExamplePlotly.html", null ],
        [ "Using Numpy", "../ExampleNumpy.html", null ],
        [ "Numpy Triangulation", "../ExampleNumpyTriangulation.html", null ],
        [ "Offset with Cuda", "../ExampleCudaOffset.html", null ],
        [ "Open Dicom Files", "../ExampleDicomFiles.html", null ]
      ] ]
    ] ],
    [ "Switching from Other Libraries", "../SwitchingFromOtherLibraries.html", null ],
    [ "Package Overview", "../PackageOverview.html", [
      [ "Repository Structure", "../RepositoryStructure.html", null ],
      [ "File Format Support", "../FileFormatSupport.html", null ],
      [ "Mesh Structure", "../MeshStructureOverview.html", null ],
      [ "Basic Math Types", "../BasicMathTypesOverview.html", null ],
      [ "Float vs Double", "../FloatVSDouble.html", null ],
      [ "Data Model Class Hierarchy", "../DataModel.html", null ],
      [ "Spaces and Transformations", "../SpacesHelp.html", null ],
      [ "How to use С++ Example Plugin", "../ExamplePluginOverview.html", null ],
      [ "State Plugins Overview", "../StatePluginsHelp.html", null ],
      [ "How to Add Plugin", "../HowtoAddPluginOverview.html", null ],
      [ "How to Connect a 3D Scanner", "../ScannerBackendGuide.html", null ],
      [ "Internationalization Guide", "../I18nGuide.html", null ]
    ] ],
    [ "API", "../APIPage.html", [
      [ "C++", "APICppPage.html", [
        [ "Topics", "topics.html", "topics" ],
        [ "Namespace List", "namespaces.html", [
          [ "Namespace List", "namespaces.html", "namespaces_dup" ],
          [ "Namespace Members", "namespacemembers.html", [
            [ "All", "namespacemembers.html", "namespacemembers_dup" ],
            [ "Functions", "namespacemembers_func.html", "namespacemembers_func" ],
            [ "Variables", "namespacemembers_vars.html", null ],
            [ "Typedefs", "namespacemembers_type.html", "namespacemembers_type" ],
            [ "Enumerations", "namespacemembers_enum.html", null ],
            [ "Enumerator", "namespacemembers_eval.html", null ]
          ] ]
        ] ],
        [ "Class List", "annotated.html", [
          [ "Class List", "annotated.html", "annotated_dup" ],
          [ "Class Index", "classes.html", null ],
          [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
          [ "Class Members", "functions.html", [
            [ "All", "functions.html", "functions_dup" ],
            [ "Functions", "functions_func.html", "functions_func" ],
            [ "Variables", "functions_vars.html", "functions_vars" ],
            [ "Typedefs", "functions_type.html", "functions_type" ],
            [ "Enumerations", "functions_enum.html", null ],
            [ "Enumerator", "functions_eval.html", null ],
            [ "Related Symbols", "functions_rela.html", "functions_rela" ]
          ] ]
        ] ],
        [ "File List", "files.html", [
          [ "File List", "files.html", "files_dup" ],
          [ "File Members", "globals.html", [
            [ "All", "globals.html", null ],
            [ "Functions", "globals_func.html", null ],
            [ "Typedefs", "globals_type.html", null ],
            [ "Enumerations", "globals_enum.html", null ],
            [ "Enumerator", "globals_eval.html", null ],
            [ "Macros", "globals_defs.html", null ]
          ] ]
        ] ]
      ] ],
      [ "Python", "../Py/APIPyPage.html", null ],
      [ "C", "../C/APICPage.html", null ],
      [ "C#", "../Csharp/APICsharpPage.html", null ],
      [ "JavaScript", "../Js/APIJsPage.html", null ],
      [ "Rust", "../Rust/APIRustPage.html", null ],
      [ "Java", "../Java/APIJavaPage.html", null ]
    ] ],
    [ "Third-Party Dependencies", "../ThirdParty.html", null ]
  ] ]
];

var NAVTREEINDEX =
[
"../APIPage.html",
"MRClipboard_8h_source.html",
"MRFrameCounter_8h_source.html",
"MRMacros_8h.html#acaebd39479bb9677a7e966765a052de4",
"MRObjectMeshHolder_8h_source.html",
"MRRenderClickableRect_8h.html",
"MRTelemetry_8h.html",
"classMR_1_1AABBTree.html#a6ac7dadcca6fb1a94c0f08d8f858938f",
"classMR_1_1ChangeMeshUVCoordsAction.html#aa8f2ca30bbf02500362d5bc387ecbcf8",
"classMR_1_1FastInt.html",
"classMR_1_1MeshOnVoxelsT.html#a11e86fffc23f0249974ea8afce2f6a52",
"classMR_1_1PointAccumulator.html#a629602337391d01befbec1b5ee3fa00c",
"classMR_1_1RenderNameObject.html",
"classMR_1_1TypedBitSet.html#a68171098d647c6f4bce72bdded8ed1e2",
"classMR_1_1VisualObject.html#a9b8b6765c96451bc5ff4518f62dd3213",
"globals.html",
"group__BasicGroup.html#gae44ca60e47ff70a1a8dd261447c8175c",
"group__FillHoleGroup.html#ga3c9dda42a6a503259d8ebba8819b514c",
"group__GeneralGroup.html#ga057a6b9ebd2b018c5b14181e28624df3",
"group__GeneralGroup.html#ga0c19303af27f7c3d1bc9fcd233ac00da",
"group__GeneralGroup.html#ga123618fe6a86bf933ee6c55b8dc3d08a",
"group__GeneralGroup.html#ga192b92fae532ff79089afc3dcc6002c3",
"group__GeneralGroup.html#ga1f89107f2c482a6e0468ab1cceb602c0",
"group__GeneralGroup.html#ga260400e6da81045fb503fc45941e0a71",
"group__GeneralGroup.html#ga2cfdabbd1ab58db19f09528e678f3729",
"group__GeneralGroup.html#ga3311d4d92a95f00493ad1ad37902ff17",
"group__GeneralGroup.html#ga39fed2172fc354aeec92cae5942b7151",
"group__GeneralGroup.html#ga402a2839352286a79e22d7c24a11be24",
"group__GeneralGroup.html#ga46c318d30136991af524514bcf7601b2",
"group__GeneralGroup.html#ga4d89fd746c820c22a3e17e271a20f609",
"group__GeneralGroup.html#ga5408e4a71f68a738707aa7706fd9c81b",
"group__GeneralGroup.html#ga5b04acd58a1b241f1923d4b2f7d2418f",
"group__GeneralGroup.html#ga61be7630e83bc41780d3e40c1dfb1351",
"group__GeneralGroup.html#ga68d4b2d56fbb76bfc31e2d8a2672fc1c",
"group__GeneralGroup.html#ga701e06f6b7ebb3c08d691ca34ffeab37",
"group__GeneralGroup.html#ga7669591d105985fc045cd1de3c799be9",
"group__GeneralGroup.html#ga7c93c68f6996971c993bc377f524e71c",
"group__GeneralGroup.html#ga835470ee64e548dcc3ab716a798a7138",
"group__GeneralGroup.html#ga89d38af7dad0c6b381376b976afb4ba5",
"group__GeneralGroup.html#ga9095d2c5e4af03ba053c40a3a91cf443",
"group__GeneralGroup.html#ga97ca2957633a2a8f6425d4f36a8df687",
"group__GeneralGroup.html#ga9e33806c583bef387721668da6199506",
"group__GeneralGroup.html#gaa4c7c57a7450860364a874cd1ca699e6",
"group__GeneralGroup.html#gaab9cdfaf33634bcf9bae0eec5a82ebb9",
"group__GeneralGroup.html#gab217e54fd04b93bb68db492b58504e33",
"group__GeneralGroup.html#gab8b2265a3371f30c9bd4bf6899a16df8",
"group__GeneralGroup.html#gabf61c09f3b0261be1832dc6fbe9c1485",
"group__GeneralGroup.html#gac69f2cbf1961ebd6741f9b67431794df",
"group__GeneralGroup.html#gacd2901166038dd400decaf6d3dac1bb9",
"group__GeneralGroup.html#gad3c55cbc78f657dbba1f5ce06e0183b4",
"group__GeneralGroup.html#gada55de86cc547515b4abee252d5cc7dd",
"group__GeneralGroup.html#gae12896dbfb3b9f1cbea264c478768f85",
"group__GeneralGroup.html#gae7ca77d5d5e54c1339264d4d0ea28613",
"group__GeneralGroup.html#gaeebde1d020087242b532c4e5039ff6fe",
"group__GeneralGroup.html#gaf594eb93e14f18674c890789f7565b57",
"group__GeneralGroup.html#gafc2767ae716cecfaa8950882596c8b7c",
"group__GeneralGroup.html#gga067afc36528fa2a554ff76aaa10efb75a25b5eb3bbef15385b5f5ff3abe46f342",
"group__GeneralGroup.html#gga3ccf27858d11d72a88bdbaf6e9d2b05da4059b0251f66a18cb56f544728796875",
"group__GeneralGroup.html#ggaba42ec493818f2de36d60f069b34cee4ad491538da818a2ba11a3195ba035cfd3",
"group__GeneralGroup.html#ggafb89f8ecc2e2d580f7447ab6d7fb0bf7a351655346b7a902dc9812da4f857c1da",
"group__MeshComponentsGroup.html#ga15d5de6ff738635f4d805cf6e8581aaa",
"group__PointCloudGroup.html#gabcec15ad6215343b3e74c4a213f6e8a1",
"group__SurfacePathSubgroup.html#ga69ad5976886828ef6adb1cfa8493cf5d",
"namespaceMR.html#a93836181db6f59783ce1351a98d59cb8",
"namespaceMR_1_1MeshLoad.html#aabe337de5edd40419753b070ba85a532",
"namespaceMR_1_1VoxelsLoad.html#a5a3e4b96e9ddb9678f554fe8a8d56a19",
"structMR_1_1AABBTreeNode.html",
"structMR_1_1CoordinateConverters.html",
"structMR_1_1FillingSurface_1_1ParamsFacade.html#a8325b4ad0b790943397e73efcd5bf41d",
"structMR_1_1ImGuiMeasurementIndicators_1_1Params.html#a96b0074c622147da725720e6028cd5e2",
"structMR_1_1Line3Mesh.html#a2324f26e0f3e5d41d2b5c9ab95f50fca",
"structMR_1_1Mesh.html#acc0ceb8ed258ca42cf125638c6940594",
"structMR_1_1OpenVdbFloatGrid.html#adb689224a478708a8f7813b0f13ba5a8",
"structMR_1_1PythonViewer_1_1UiValueUint.html#a4c2014f4123048e8f920905d9707589e",
"structMR_1_1SymMatrix4.html",
"structMR_1_1UndirectedEdgeUndirectedEdge.html",
"structWasm_1_1TypedArrayValType_3_01float_01_4.html#a9bb35deedbab6578980a5f1bb74f3809"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';