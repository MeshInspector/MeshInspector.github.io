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
"group__GeneralGroup.html#ga70080e512ec307c18c74a4e0972952fb",
"group__GeneralGroup.html#ga76602992e23d6f79b59d711bca173a3f",
"group__GeneralGroup.html#ga7c7a861d6d96b26592bb64ac801d6f43",
"group__GeneralGroup.html#ga834d20a0c8af344b1de9104cb8d7185c",
"group__GeneralGroup.html#ga89c5d25b89eac58d6a7f0e1a09808c9b",
"group__GeneralGroup.html#ga907b47dc446af6c29603325828130005",
"group__GeneralGroup.html#ga97ac4ee2142618c5639b5a67cccef1c2",
"group__GeneralGroup.html#ga9e26f390ed407d1f6e7170b23f1afe9b",
"group__GeneralGroup.html#gaa4c317887a4c55672bcca1fa1534b2b7",
"group__GeneralGroup.html#gaab87250b45207cc9942d0f5a85d6cf58",
"group__GeneralGroup.html#gab1f454a901b8112f6fbd98d767edec6d",
"group__GeneralGroup.html#gab893ec6d092032257b91b7fcbcb6a58a",
"group__GeneralGroup.html#gabf4d77cea93bab673b2b6cf427789622",
"group__GeneralGroup.html#gac6600aa034fd38dd044d211fe76570ef",
"group__GeneralGroup.html#gacd06ecfde8f0637bb01c0d36d8605bef",
"group__GeneralGroup.html#gad39fc2c9b30695ac78272431c20efe9e",
"group__GeneralGroup.html#gada3157584160d268f80f9a5fab72182c",
"group__GeneralGroup.html#gae114314b5aed7bba0a568a6265baa38f",
"group__GeneralGroup.html#gae7af679c3eb052bec144b61413a52372",
"group__GeneralGroup.html#gaee900463cf938244f0a05aa2b61b66b2",
"group__GeneralGroup.html#gaf56c4211ae251d9b95a7c29819faf571",
"group__GeneralGroup.html#gafc117a9ecbdf0dd6793d43b12f1d659d",
"group__GeneralGroup.html#gga0467e77cf6f92e5f94c8d1d75eef8a76ae93f994f01c537c4e2f7d8528c3eb5e9",
"group__GeneralGroup.html#gga370683fe5e745d7ea982e94c2ae476dcaa4ffdcf0dc1f31b9acaf295d75b51d00",
"group__GeneralGroup.html#ggaba42ec493818f2de36d60f069b34cee4a7a1920d61156abc05a60135aefe8bc67",
"group__GeneralGroup.html#ggafb67fe49bcb6006882e7b08e51b2eeffa93cba07454f06a4a960172bbd6e2a435",
"group__MeshComponentsGroup.html",
"group__PointCloudGroup.html#ga98ac77273eb374aff599b70216768f96",
"group__SurfacePathSubgroup.html#ga3887057b7aa95d9993b5ce57130c25a6",
"namespaceMR.html#a626821a3551ab1b67dc553a092bd0a2f",
"namespaceMR_1_1MeshLoad.html#a8128d777884c3d08c6166dee7b772c83",
"namespaceMR_1_1VoxelsLoad.html#a1679273711f98deaa8bb82cf59834512",
"structImGui_1_1SavedWindowPosParams.html#abec52796b93dfc05ed43a9d1ba21b070",
"structMR_1_1ContoursDistanceMapOptions.html#ad970162a0cd7b031b6f1394f856f5ba0",
"structMR_1_1FillingSurface_1_1CellularSurface_1_1Params.html#ade37230975e903a0e87eb93638890fba",
"structMR_1_1ImGuiMeasurementIndicators_1_1Params.html#a71c5fbbf63729c0ca109e02507b73f7c",
"structMR_1_1Line.html",
"structMR_1_1Mesh.html#ac127a110cf4ae135424a266306fc6788",
"structMR_1_1OneMeshContours_1_1ConstIterator.html",
"structMR_1_1PythonViewer_1_1UiValueString.html#aade37b10bc2534fd2bac8dbc6a187d5f",
"structMR_1_1SurfacePointWidget_1_1Parameters.html",
"structMR_1_1UI_1_1TestEngine_1_1detail_1_1BoundedValue.html#ad64f2e2f9194fde2222f1ecc5cb37a47",
"structWasm_1_1TypedArrayValType.html"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';