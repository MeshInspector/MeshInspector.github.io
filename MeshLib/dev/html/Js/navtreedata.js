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
  [ "MeshLib JavaScript Docs", "index.html", [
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
        [ "C++ Application Based on MeshLib", "../BasedApplication.html", null ]
      ] ],
      [ "General Samples", "../Examples.html#GeneralExamples", [
        [ "Mesh Load and Save", "../ExampleMeshLoadSave.html", null ],
        [ "Export Raw Triangles", "../ExampleMeshExport.html", null ],
        [ "Mesh Modification", "../ExampleMeshModification.html", null ],
        [ "Mesh Boolean", "../ExampleMeshBoolean.html", null ],
        [ "Boolean Benchmark", "../ExampleBooleanBenchmark.html", null ],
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
      [ "C++", "../Cpp/APICppPage.html", null ],
      [ "Python", "../Py/APIPyPage.html", null ],
      [ "C", "../C/APICPage.html", null ],
      [ "C#", "../Csharp/APICsharpPage.html", null ],
      [ "JavaScript", "APIJsPage.html", [
        [ "Namespace List", "namespaces.html", [
          [ "Namespace List", "namespaces.html", "namespaces_dup" ],
          [ "Namespace Members", "namespacemembers.html", [
            [ "All", "namespacemembers.html", "namespacemembers_dup" ],
            [ "Functions", "namespacemembers_func.html", "namespacemembers_func" ],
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
            [ "Variables", "functions_vars.html", "functions_vars" ]
          ] ]
        ] ],
        [ "File List", "files.html", [
          [ "File List", "files.html", "files_dup" ],
          [ "File Members", "globals.html", [
            [ "All", "globals.html", "globals_dup" ],
            [ "Functions", "globals_func.html", "globals_func" ],
            [ "Enumerations", "globals_enum.html", null ],
            [ "Enumerator", "globals_eval.html", "globals_eval" ]
          ] ]
        ] ]
      ] ],
      [ "Rust", "../Rust/APIRustPage.html", null ],
      [ "Java", "../Java/APIJavaPage.html", null ]
    ] ],
    [ "Third-Party Dependencies", "../ThirdParty.html", null ]
  ] ]
];

var NAVTREEINDEX =
[
"../APIPage.html",
"__all_8d_8mts.html#a09a96b51e49ff0ef1423ba189fbac6dc",
"__all_8d_8mts.html#a1c62b5191488faa8c8049640ed100142",
"__all_8d_8mts.html#a2ace8476a4bf176d253a5464f76af157",
"__all_8d_8mts.html#a3a94a89bac643161f3644fc2afa76706",
"__all_8d_8mts.html#a4a0aefd6607246f44e9303d315567b58",
"__all_8d_8mts.html#a5cfc020b46f913722d09312d9cddb8cf",
"__all_8d_8mts.html#a6ff34390379996661a1227f46f479d38",
"__all_8d_8mts.html#a8035809c026843094a20e1a6570c688b",
"__all_8d_8mts.html#a91329603d9d5c31da5807cd731bf47ed",
"__all_8d_8mts.html#aa0bff366b1ac81488384162f1c9d4a54a6daf7f033594d7a2109b59de2f0e435c",
"__all_8d_8mts.html#ab152e38addc9865a033ed991583c1395",
"__all_8d_8mts.html#ac611064a7fc15cfe0c055262d4d86f99",
"__all_8d_8mts.html#ad72574a7fec528323b1266d202c64a4ea3a4f14844a0306bc786bdd90224db862",
"__all_8d_8mts.html#ae84f8fe5eacf0aa69fe47aab954a0ea2",
"__all_8d_8mts.html#af95caa3bca9572c609cf8d9ed1ff1c40",
"classAABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box3f.html#ac310426a4fe789a97a164e909d8b13d7",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter.html#af5ab30337fad9fc74afd77e8ab9816f3",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__e290c5c25ee8f33ce265340772290737.html#ad444484347a3dff1142266c1a544878a",
"classBMap__MR__Id__MR__ICPElemtTag__MR__Id__MR__ICPElemtTag.html#a4053cb4f8fe41b0bd1960332d017c07d",
"classBendTextAlongCurveParams.html#a6188bf3b29683473f03c8481949bc47b",
"classBox1f.html#ab5fb36d59e9f73b232195cd9699db5ec",
"classBox3f.html#a2efdc4def45b38f4a5aabc03b17b01d1",
"classBuffer__MR__GraphVertId__MR__GraphVertId.html#ab370876b2b8169ae7bf5196a14404e15",
"classChangeDualMarchingCubesAction.html#a049ab484a6253e1b7c09221f1af3a0b0",
"classChangeSceneAction.html#a42c51772d8446dce8702b292392e054b",
"classColorMapAggregator__MR__FaceTag__PartialColorMap.html#abb9bab7a97cde0fce1262be13875311c",
"classConeObject.html#ae991fd80b5d15a3a3ab69a61174bb4a2",
"classCylinderObject.html#a0be6648ddf85b956066a81f82f5544a4",
"classDenoiseViaNormalsSettings.html#a6ce6414dccb0d5070e79fbeafe90a01c",
"classDistanceMeasurementObject.html#a120135225ca98db070dd601df9040a77",
"classEdgeBitSet.html#a8b72a4ee8808c379c7fedb8e73857c57",
"classEdgePoint.html#a5191230453b7e7cf531deb1c89790fa2",
"classFace2RegionMap.html#a5a7f1656323d40cca4c40eb0ff715f9a",
"classFaceMap.html#a5ab479a22eb4b51366d4a7757d3f541e",
"classFeatureObject.html#a9ea8be4b72c7300319caeca5d8a9455f",
"classFeatures_1_1Primitives_1_1Plane.html",
"classFindDisorientationParams.html#a346eebb39e423bfe1fb76f92a524532b",
"classFreeFormDeformer.html#a08b8aaf455429217a79046694b8c612e",
"classGraphEdgeId.html#a13a49332ed81b93d927851403f5d80e7",
"classICPProperties.html#a5c69f5e8c28b8300d9a2cbb0e0d6cb5a",
"classIntersectionPrecomputes__float.html#addc473e3eba1ca36f1b512a38bcc1e3c",
"classLineObject.html#a62eab85fbefc9d0e0c0a48a11fd357d3",
"classMapOrHashMap__MR__EdgeId__MR__EdgeId.html#a2bb46c01825064671cd37cd9ae59df17",
"classMatrix3d.html#a752db09b417c37387bf36f373ebccf48",
"classMeasurementObject.html#a0e73ef33c02e18ddb5fdb8db83fb849f",
"classMesh.html#ab054fb718c4aef2d9754190088a2959a",
"classMeshComponents_1_1ComponentsFaces.html#aeecad5752fd5839ecbd5e6317052b592",
"classMeshOnVoxelsT__const__MR__Mesh__MR__FunctionVolume.html#a390b73b6a91a536f398170efaabadb95",
"classMeshSave_1_1CtmSaveOptions.html#ac1ab6c6d4e9c5fdb70ce08fb24a8105b",
"classMeshTopologyDiff.html#abeaced250445c677e974f6e7b18543e3",
"classNarrowNeckSegmentPolicy.html#ad0e679b6f7b809dcac41c27ee4a4992e",
"classNoDefInit__MR__GraphVertId.html#ade3bc9a30ba80ee57467e664b0a2d04a",
"classNormalsToPoints.html#ab484dabe6aeff5eb416775400087edd4",
"classObject.html#a7e6001dd3860c17fbe3f0d011701e2cb",
"classObjectDistanceMap.html#ae68f82e0b871644bafa9a3969f787d01",
"classObjectLabel.html#a919e0ae94e02eecf2ad277dfdef6c001",
"classObjectLinesHolder.html#a6f50a48ee76256eeceacece7142a26f5",
"classObjectMesh.html#af260093b1f8e06f20ac82315ea3a7ce1",
"classObjectPoints.html#a39f0083f357621533bbe39e28ddeb57b",
"classObjectSave_1_1Settings.html#a58b882d7dc167f4bbebf2adf45efc761",
"classObjectVoxels.html#af51e34fee55aa46b282e5497a3052c59",
"classPixelBitSet.html",
"classPlaneObject.html#a32777d496d040eaf5c07cb0503814564",
"classPointMeasurementObject.html#a1d292a031af3d6ee18abd96165a8ed07",
"classPointObject.html#afb1ee83cedd8e1d47ff22f1e835f20d4",
"classPolyline2.html#a10ffd1e1e283f0f38a9b3f86b4a778c0",
"classPolylineTopology.html#aa9226e185192b5b5908b9dc8d5a4c770",
"classQuadraticForm2f.html#a97c8431c78254ddd81e82c3f91ab96ed",
"classRasterSaveSettings.html#a25276c4b852f58e01f345cf5838fe774",
"classRigidXf3d.html#a7a48936b5c523e457e9531a92caf8390",
"classSelfIntersections_1_1Settings.html#ac4a43f391a38fcd8f917100f83103030",
"classSimpleVolumeMinMax.html#a8aaebabb8c97384e7cbe726a71927c62",
"classSphereObject.html#ab28e59e9635465446a69fefde5a35c0b",
"classSymMatrix3__unsigned__char.html#a5c8636b7a9afce8a230e8e69ad356cae",
"classSymMatrix4i64.html#a67bb521faa84631e941838e81031569c",
"classToolPathParams.html#a340a532ccd59bdd3603b9f410676e90c",
"classTriangulation.html#a14e09156742687b017857c93d41a59ff",
"classTypedBitSet__MR__Id__MR__ICPElemtTag.html#af9c8f403f5be18cbe5797d8f72906b44",
"classUndirectedEdgeMap.html#a0886fa7358f722799f528272e86a74dc",
"classVdbVolume.html#ac4a2668583af38e977e928fbfbf27c18",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box2f__MR__NodeId.html#a3d836fbc09918e078282c85da66f9383",
"classVector__MR__AlphaShapeNei.html#acce05d76faed5accbd656f52edc32570",
"classVector__MR__EdgeId__MR__FaceId.html#a6fbc2e0a3baaf9b91192eb5f47d0b690",
"classVector__MR__GraphEdgeId__MR__GraphEdgeId.html#aaec5e4d28da4d44415b2a41aa61b735f",
"classVector__MR__MeshBuilder__VertSpan__MR__FaceId.html#a494ca72f04aa84e7194a3f35ffdf9a9b",
"classVector__MR__NodeId__MR__NodeId.html#a03ce6a09af891585610a13bf7087140a",
"classVector__MR__PixelId__MR__PixelId.html#a507648472d6ae910ea0b40accc116ce1",
"classVector__MR__TextureId__MR__TextureId.html#ae92a35a12b43f4bec92731c899b7e02a",
"classVector__MR__Vector3i__MR__VertId.html#a5278fb7439e08ae64135c7b86a92b337",
"classVector__MR__VertId.html#ad42a48e271a2bca19e8d570d630605a0",
"classVector__int.html#a09699551e32278a2461684a01c9bc1f7",
"classVector__std__array__float__33__MR__VertId.html#a62f22c5ff98604260f429602df3e5d38",
"classVert2RegionMap.html#aa97fe0a4eac93064c5885f9344095587",
"classVertCoords2.html#ab9b76dcb506769cc1a8486c0b6f08016",
"classViewportProperty__unsigned__char.html#ad8cf00558b8c568082e170e3b422da39",
"classVoxelBitSet.html#ae3130ce1b2aa65c9f6a9bed835fe87bc",
"classWatershedGraph__BasinInfo.html#a36766287564b472f32e9112f5b5feb95",
"classexpected__MR__DistanceMap__std__string.html",
"classexpected__MR__Raster__std__string.html",
"classexpected__MR__VoxelsLoad__DicomVolume__std__string.html#a63214a23734523f9c85daa6df7e79f07",
"classexpected__std__vector__std__vector__MR__Vector2f__std__string.html#a19772769326b219eb2ca2b1a2fc1291e",
"classphmap_1_1phmap__flat__hash__map__MR__Id__MR__ICPElemtTag__MR__Id__MR__ICPElemtTag__phmap__Hf3c144e684e491862d4c18f6552a3f02.html#ac2925d0dd54f48df5a4fa7742739f95d",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__MR__EdgeId__phmap__Hash__MR__Undirec5486d11576c891b34217f3b24fda7dcf.html#aac8e2dfd8119b41eee6accbf706df6de",
"classphmap_1_1phmap__flat__hash__map__MR__VertId__MR__VertPathInfo__phmap__Hash__MR__VertId__phm4ab454b36134eb2f4ca486436e67bafe.html#a61b9a3180dc76dab9988bebd4b5fc4b9",
"classphmap_1_1phmap__flat__hash__map__std__filesystem__path__std__string__phmap__Hash__std__file7fdcc8246726adcea056d07728750a15.html#a0e8dc326b5b4766c6e97a3fc69389421",
"classstd__function__MR__MeshOrPoints__ProjectionResult__from__const__MR__Vector3f__ref.html#aae189ea1b8cfe679b94a54d619b8df50",
"classstd__function__double__from__MR__VertId__MR__VertId__MR__VertId.html#ad7a81fc18b50e0522d3b5b0084878f4c",
"classstd__function__void__from__MR__UndirectedEdgeId__const__MR__Vector2f__ref__float.html#a11b6796c527df131762638f0d1962dc1",
"classstd__optional__MR__Mesh.html#a6ee374d1124f93b65decc8f34bfb3a5f",
"classstd__optional__float.html#a3728efa7d55a39a4076147ac5d2b7f3d",
"classstd__pair__const__MR__ObjId__MR__ObjId.html#aae9cfc28b215a77d5d51992b0c411146",
"classstd__shared__ptr__MR__AngleMeasurementObject.html#a21bf0177c6118b2325d00db9e01a013b",
"classstd__shared__ptr__MR__ChangeMeshFaceSelectionAction.html#aac8ee0099a6534c4c0e35f5a405127c2",
"classstd__shared__ptr__MR__ChangePointPointSelectionAction.html#a6bdcc04b59820b909112022a8890c382",
"classstd__shared__ptr__MR__DistanceMap.html",
"classstd__shared__ptr__MR__Nesting__IBoxNestingPriority.html#aa414aefcf3c0bf8a39b81ab564facb49",
"classstd__shared__ptr__MR__PartialChangeMeshDataAction.html#a45aed2b5d55272208ecc0a0ed4420514",
"classstd__shared__ptr__const__MR__FittedBSplineSurface.html#ac5b7e96f1df6169cf9f119bbee23ad86",
"classstd__variant__MR__Polynomial__double__0__MR__Polynomial__double__1__MR__Polynomial__double_355f2085f539f0809e9ed719c9982a1e.html#a57d8e7193e0e280fca204f8665d87292",
"classstd__vector__MR__AABBTreeWideLeafTri__MR__Allocator__MR__AABBTreeWideLeafTri.html#aef4d0f6f12df2f4577a87125f6902d7a",
"classstd__vector__MR__CNCMachineSettings__RotationAxisName.html#a9f1543f777de7201fa03dd1b62fbce11",
"classstd__vector__MR__EdgePointPair.html#a7bbd0f7ba4bae00c49fa545f1eca2af3",
"classstd__vector__MR__FeatureObjectSharedProperty.html#a0b38bcb813457b6294699c9a14b30f38",
"classstd__vector__MR__GraphEdgeId__MR__Allocator__MR__GraphEdgeId.html#a80e68f3547519fe3e0400dee54bf81b0",
"classstd__vector__MR__Line3d__MR__Allocator__MR__Line3d.html#a4684d6831735854e7bba3164a568257c",
"classstd__vector__MR__MeshTexture__MR__Allocator__MR__MeshTexture.html#a06c8f2dbb0873e70cf73c5b604db1d92",
"classstd__vector__MR__ObjId__MR__Allocator__MR__ObjId.html#a3a6b55f7983fddc46e41c4c540231d93",
"classstd__vector__MR__PointPair.html#a6c80815ca6d558cac3470601427abd83",
"classstd__vector__MR__SomeLocalTriangulations.html#aff97d3361c0ba5c1c79e7b73ccd3d193",
"classstd__vector__MR__VdbVolume.html",
"classstd__vector__MR__Vector3i.html#a1eae83d69a80f799232f5469426a8ebb",
"classstd__vector__MR__VoxelBitSet.html#a27d2f185ec547b5b3d6969c86f39338a",
"classstd__vector__expected__MR__VoxelsLoad__DicomVolume__std__string.html#a0eddb317858faf2d825aa227c38fbc85",
"classstd__vector__std__array__MR__VertId__2__MR__Allocator__std__array__MR__VertId__2.html#a3be6e707da288b7726ab9cc5c30f799f",
"classstd__vector__std__shared__ptr__MR__BasicUiRenderTask.html#ab7497cced6e84470612011315b1f0ee2",
"classstd__vector__std__shared__ptr__MR__ObjectVoxels.html#a62fafae035eaa5a17db204f4a79709e9",
"classstd__vector__std__vector__MR__Vector2d.html#a8431842ae5118877b870d69a0cb58104",
"functions_vars_b.html",
"index_8d_8mts.html#a11132ecb16c513918db84f9da5dd4c3c",
"index_8d_8mts.html#a2b65489c9bc3248a01b5a9e9430c35ed",
"index_8d_8mts.html#a4acec084b71cacaf2ea07f741ab9ccb7",
"index_8d_8mts.html#a68198febf8f849e9d46f42042cb7fa37",
"index_8d_8mts.html#a84e319f7ab82a4463acba2d3aa2e9b3a",
"index_8d_8mts.html#a9e45b0ab6d0c042cc93a86d0061cbe51",
"index_8d_8mts.html#ac131fdeaafdad9762ccfd4255bb38849",
"index_8d_8mts.html#ae0d6dd84dbfcef1489ab007a4719e9e8",
"index_8d_8mts.html#afe04410ff28f6b7dabb33afe2e075266",
"namespaceMeshComponents.html#a179805e45e3cfb74d38625950738468e",
"namespacePlanarTriangulation.html#a250055b7d87c3860497b2f9165c24fda",
"namespaceVoxelsSave.html#ae279baa3d1c84df746ddf6e00ebc31e9"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';