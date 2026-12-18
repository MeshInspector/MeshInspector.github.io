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
"group__FillHoleGroup.html#ga334e0a0d309a569265caf591d1a78324",
"group__GeneralGroup.html#ga0568cc66101d05347d62733b8e9e6e1a",
"group__GeneralGroup.html#ga0c165bcc8653a7af45f1680f2ed83811",
"group__GeneralGroup.html#ga1234a4f577e760334131d6161b7c68ca",
"group__GeneralGroup.html#ga19250559074367ec9c94fb269e4edbf0",
"group__GeneralGroup.html#ga1f8072d5242c289b8aa4c442285102e2",
"group__GeneralGroup.html#ga2602b79cd912cfb7b2f45b1b00ac3423",
"group__GeneralGroup.html#ga2cf1d840779aa0c63f819f6e05a26f5b",
"group__GeneralGroup.html#ga330cc38296885d29be925e2ab7d97eef",
"group__GeneralGroup.html#ga39fd49331c460c5a968a62a2140d2990",
"group__GeneralGroup.html#ga4026047e5b2606e85f6b474de3b015e3",
"group__GeneralGroup.html#ga46bdc412f995f806c9a1cbb17969eb3a",
"group__GeneralGroup.html#ga4d79ee45f0088d8ef788b1d7dabc72a6",
"group__GeneralGroup.html#ga54078c8d4e2a3473d6e15a932c107cd4",
"group__GeneralGroup.html#ga5af2323fdea7a481a60381fa74026462",
"group__GeneralGroup.html#ga61baa844efa1ebb8a509db54e7fa814c",
"group__GeneralGroup.html#ga68cf9c6f2db9cf657f558afd9216a48b",
"group__GeneralGroup.html#ga700dee77fa82afbe743aa424eb782e2d",
"group__GeneralGroup.html#ga76651da13086ba0e63b4edf2ac234ca5",
"group__GeneralGroup.html#ga7c86003c754649f6ef52d71fcfb9d382",
"group__GeneralGroup.html#ga83514f8c96c2dd11af082fa0aac85927",
"group__GeneralGroup.html#ga89d2434cf631084a41b1e4afa7ba1060",
"group__GeneralGroup.html#ga907f52db81d2492d6da4f0359603a87f",
"group__GeneralGroup.html#ga97b86b8de173c41ecb9d6b4c2abe7b65",
"group__GeneralGroup.html#ga9e31f265784a03606af67d96f726c35c",
"group__GeneralGroup.html#gaa4c57b8fd82ce41fabcc0f1a4d1d4c20",
"group__GeneralGroup.html#gaab997008dde5f70fe286479b19e55652",
"group__GeneralGroup.html#gab20f149e1bd55d7df88bd59dc8ba2349",
"group__GeneralGroup.html#gab8b07248a367fe492510d68b8052190c",
"group__GeneralGroup.html#gabf5a84325d8fc0c434b810083942d5d2",
"group__GeneralGroup.html#gac68e153a1cf7d72f90f9af6be0555d6e",
"group__GeneralGroup.html#gacd259cc34db34b6aee3060c1baf8822d",
"group__GeneralGroup.html#gad3b7fe6445d0f17096617bd789144fd0",
"group__GeneralGroup.html#gada46b69d3d2ace0362d693aafcee7f0f",
"group__GeneralGroup.html#gae11fb18e48834d5bb7d3bca60862f695",
"group__GeneralGroup.html#gae7c419aebb40aa7937984ceba3489254",
"group__GeneralGroup.html#gaeebd4bef93283f73be72ea619fe1eca3",
"group__GeneralGroup.html#gaf593d5ead23554b139cab4b4f9898a82",
"group__GeneralGroup.html#gafc243a4d7a4db10effb980ef1d5ea53f",
"group__GeneralGroup.html#gga05195fdcf0d1d90b73a5d24b11150005ae93f994f01c537c4e2f7d8528c3eb5e9",
"group__GeneralGroup.html#gga3ccf27858d11d72a88bdbaf6e9d2b05da0eaadb4fcb48a0a0ed7bc9868be9fbaa",
"group__GeneralGroup.html#ggaba42ec493818f2de36d60f069b34cee4ac6568e77f61109390e82d035aaacaef0",
"group__GeneralGroup.html#ggafb89f8ecc2e2d580f7447ab6d7fb0bf7a351655346b7a902dc9812da4f857c1da",
"group__MeshComponentsGroup.html#ga144b55cc0f8b4e8963f7316fa8abc761",
"group__PointCloudGroup.html#gabc9d6a3d4680264055d93f5039ee962e",
"group__SurfacePathSubgroup.html#ga68f07a93e6327856641283127199b6be",
"namespaceMR.html#a9381161a7388eeabb33982f4df1cf1c3",
"namespaceMR_1_1MeshLoad.html#aa65ded146354439af8235dd0b03d898f",
"namespaceMR_1_1VoxelsLoad.html#a45ad7e33491adf48887a084a760ce0dd",
"structMR_1_1AABBTreeChildEncoding.html",
"structMR_1_1ConvertToIntVector.html",
"structMR_1_1FillingSurface_1_1ParamsFacade.html#a3f8437e613d46cad940b821aa4eedfa4",
"structMR_1_1ImGuiMeasurementIndicators_1_1Params.html#a8a1c146ca3e43adede8f2fb9c453dbe9",
"structMR_1_1Line3Mesh.html#a13bcc7a7757286de5b44e0d5157828d2",
"structMR_1_1Mesh.html#aca0ea331ec5aeb3272f57d67aef2572a",
"structMR_1_1OpenVdbFloatGrid.html#a67138a31937788dbe80548806ccb75f2",
"structMR_1_1PythonViewer_1_1UiValueUint.html#a4c2014f4123048e8f920905d9707589e",
"structMR_1_1SymMatrix3.html",
"structMR_1_1UiRenderParams.html",
"structWasm_1_1TypedArrayValType_3_01float_01_4.html#a9bb35deedbab6578980a5f1bb74f3809"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';