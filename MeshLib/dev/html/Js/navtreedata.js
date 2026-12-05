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
"__all_8d_8mts.html#a0aaa2ca9f0e16f29713208cff96951ae",
"__all_8d_8mts.html#a1f12cb35fee291c54b6694e6145549a0",
"__all_8d_8mts.html#a2ea078f8b853bee987795235450739ea",
"__all_8d_8mts.html#a404a74bd0ee0244bde1dcd1b42f2a19c",
"__all_8d_8mts.html#a52559b9e925a6bccbebc30da16bb92b1",
"__all_8d_8mts.html#a67de20a1a94294475059e7ffa9d45429",
"__all_8d_8mts.html#a7b0bb3b1936ebcb344caf73d5fb43c03a2b47f7eab9de896f6054c1186f32f179",
"__all_8d_8mts.html#a8d406955544d947ef48f4b3fb1bf22efa0e21a695eb09681881cc31bb221fb174",
"__all_8d_8mts.html#a9ec0630a2503ba0a9fb7623feaf44ce7",
"__all_8d_8mts.html#ab0f713268db6049e1ee5f49500f93463",
"__all_8d_8mts.html#ac79d460da5b839b793c8dc04f85df653",
"__all_8d_8mts.html#ada6a124499aac851da36d77a1d3e5f20",
"__all_8d_8mts.html#aec93b55c02862ad24cb5ad8155c797d7",
"__all_8d_8mts.html#afc898606fb748f4b4647d80d981e7ae4",
"classAABBTreePolyline3.html#a22d6263f04b0847c3bef91c1ec63a043",
"classAddVisualProperties__MR__FeatureObject__MR__DimensionsVisualizePropertyType__diameter__MR__39aa344e4d984b5e84a0ec28f85ea294.html#a973824fb246ce6b14686d89f61432b68",
"classAlphaShapeStats.html#aa5ba5c3caf7a3e0cb2740a8905d704cf",
"classBSplineSurface.html#aa7708ba3582098c3a7943987b199ce59",
"classBitSet.html#a9ca5f504eaf19183ac55259d3eb45271",
"classBox1i64.html#abcccec0f71dcd87761b3d6fd5219f638",
"classBox3i.html#af6e3748648ba33a8ef8ee65418d642f0",
"classBuffer__MR__NodeId__MR__NodeId.html#a811d5ae229db665ce9202382f7a53291",
"classCNCMachineSettings.html#ae2b8c6cc05a7e91e96d82bca47c160d5",
"classChangePointPointSelectionAction.html#adcbe4d90b7a419395fc3c695fa8dc3cf",
"classCloudPartMapping.html",
"classConeObject.html#a9c99a14c2f25dfe4021902a9b5d2908c",
"classCutMeshResult.html#aba4c536c94123ba45da0481a8f9e2fc4",
"classDecimateSettings.html#ae8d10c096017a745256939fc3828c5ba",
"classDistanceMapLoadSettings.html#a12d7f127ee376a5440e1a115e7ce1a2f",
"classEdgeBMap.html#aa80e6346d46e793e15039c96070faa7b",
"classEdgePathsBuilderT__MR__MetricToAStarPenalty__ReachedVert.html",
"classEmbeddedStructureParameters.html#a84b15cef724417fe8f09bc1c89510341",
"classFaceDistancesSettings.html#a6befc459ef523747938c414d1126f531",
"classFastWindingNumber.html#abc10daa3595c661a1ab086729094a25e",
"classFeatures_1_1MeasureResult__BasicPart.html#aa302f94342c4489066302faa1f5a0a04",
"classFillHoleParams.html",
"classFixUndercuts_1_1ImproveDirectionParameters.html#a0eb78744453f06038127c9bd1653781c",
"classGraphEdgeBitSet.html#a3989a92ee40261144193a3219e4387e5",
"classHeap__float__MR__GraphVertId__std__greater__float.html#a6e4733ddca30e45c89ecf046999a66de",
"classImage.html#ad1585df201f1bd8d30060ae807086fec",
"classLine2d.html#ae13b85b8b8c0684cbb4e8180f537c7e1",
"classLineSegm3d.html#ac4434488ba7c664851c7754ae3b3fb94",
"classMatrix2b.html#acc3a339a490584ac7ae76e72128e6542",
"classMatrix4d.html#a387332244b7a7cdae5261bdd9cf186c5",
"classMergeVolumePartSettings.html#ae23a4d97b81030c55e92f068116c9b8d",
"classMeshBuilder_1_1Triangle.html#aab96982cb415ef1c8bbdb7477686e8db",
"classMeshLoad_1_1NamedMesh.html#a0eb7cc282c2e5ab3d60dbd691ff43212",
"classMeshOrPoints__ProjectionResult.html#a4f28382a56d38014bb5fdd91a504369c",
"classMeshTopology.html#a0f25ce3887665890d7acb32b004e65b4",
"classModelBaseRenderParams.html#a1302a9593053c6373d7b3f6b5ee4f866",
"classNesting_1_1Nesting3mfParams.html#a72667df9d63ed3bcdd4522f2914a8aea",
"classNoDefInit__MR__Id__MR__ICPElemtTag.html#ac467ca5df0cd5cdfcc1c89ab249c1642",
"classNodeId.html#ac529c165494a31d09544b5b54273ebb2",
"classObject.html#a33c060a13b396268a3a90db2fc447bda",
"classObjectDistanceMap.html#aceca7a591aaea5083bb53ea07343d0f9",
"classObjectLabel.html#a6df791179429ef00ea53fc479c5fabaa",
"classObjectLinesHolder.html#a4da56aa68c88b44bfe0f1a8d4832d3cd",
"classObjectMesh.html#ad3e4ab01c568d72a5b718158ca05e588",
"classObjectPoints.html#a0bc3c498e4c265bed4c970057d289130",
"classObjectPointsHolder.html#adb6cf949a88ae712456d879f3d9dd6d8",
"classObjectVoxels.html#adfe727a0a16cfaa4ab65080c0fc188d5",
"classPartialChangeMeshAction.html#adf9d5016f9b55b8683be60a58ad22205",
"classPlaneObject.html#a068129fb3ceddf909e52e04f02a9ef32",
"classPointCloudRelaxParams.html#a06b0a5529b7c267114731c82c6d17c0a",
"classPointObject.html#add2c914189c54f744813387a92e86dd9",
"classPointsToDistanceVolumeParams.html#a74f8bc46a6a31f90f0685e4955af9d1a",
"classPolylineTopology.html#a270ab90b44497f88232c2ba12a169eda",
"classQuadraticForm2d.html#a44550793d58cab65206681391f7f00a9",
"classRadiusMeasurementObject.html#aff4496e91c3734d1dd0e601cf58461cf",
"classRigidScaleXf3d.html#a263cf8b3345660b62fca771da2b6b2e3",
"classSegmPointf.html#a83b82e6f8abd9df3d43b17361bb50786",
"classSimpleBinaryVolume.html#a1e534b356855fa9dd632cd43a5168919",
"classSphereObject.html#a2a06a46abce3bdee322c94482aa09b8d",
"classSymMatrix2f.html#a0d372210f432757a0435f7a6df8abca4",
"classSymMatrix4d.html#aaa5f3bf24293a382da32581a842313aa",
"classTexturePerFace.html#a2fc105c19fc51dae9c26fa48e39e6dfd",
"classTriTriDistanceParams__double.html#a5b104534264f63fbf9f910ee01c1c799",
"classTypedBitSet__MR__Id__MR__ICPElemtTag.html#a2ce7c771d187b9a24ce992e9149f4ab0",
"classUndirectedEdgeBitSet.html#a247309db1d4b4a9d80214f2cdf45a5b2",
"classUndirectedEdgeSetBitIterator.html#a82d0088069544e66563b04ad809ac1ad",
"classVector2i64.html#ad6110e3e2b38f55bdfd99d30ab7da4ad",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box3f__MR__NodeId.html#aae110f212e98eeec8f2a8fd21dd06748",
"classVector__MR__Box3f__MR__NodeId.html#a2becc7b46233639f8161f83163e520dc",
"classVector__MR__EdgeId__MR__VertId.html#a718184cca8a38d5adf04822f1c37d4e0",
"classVector__MR__GraphVertId__MR__GraphVertId.html#ad11d21b1db5aeb32f7cbbed3a94d1419",
"classVector__MR__Line3d.html#a205c8abfbc699521c71f4ba157fa3533",
"classVector__MR__Nesting__MeshXf__MR__ObjId.html#aebd4e33a12af098b3a508929261310e1",
"classVector__MR__OneMeshIntersection.html#a49cc4dacf577876fa29ccd44eda7b11f",
"classVector__MR__RegionId__MR__RegionId.html#a865aa4f9830b1ca099800505cf97d867",
"classVector__MR__Vector2d__MR__VertId.html#abbf8177d3da03b01e49cff6f29e3f806",
"classVector__MR__Vector__MR__VarEdgeTri.html#accc01b7a76f767cd1d82d9bb0e563f95",
"classVector__MR__VertId__MR__Id__MR__SurfaceDistanceStartTag.html#a391796d04bbbc94438c7013a0686b06b",
"classVector__char__MR__VertId.html#a83b0fc633b4adacb7e8ef05e02a85844",
"classVector__int__MR__FaceId.html#a81c845a7e0d60dfb758a0d0423db4f30",
"classVector__int__MR__VertId.html#a9482f47b7e822b12977130eff27023c8",
"classVector__std__pair__MR__EdgeId__MR__EdgeId.html#ac8ae23abedb88beba648bc615f414a9f",
"classVert2RegionMap.html#af650afd461ce78896a49c622fc9172e7",
"classVertCoords2.html#af19b7dc257338bc5b41477da23af030a",
"classViewportProperty__MR__Matrix3f.html#a4e4d7091e64f5426e425cae4e9d1d970",
"classVoxelBitSet.html#a186233e8e2f8113af858c58cb89b81a5",
"classVoxelsLoad_1_1RawParameters.html",
"classWholeEdgeBMap.html#a329c1733fac49ff1966ad7300ccce784",
"classexpected__MR__LoadedObjectT__std__string.html#accee07228ca673cee2c706e3bec6a3a1",
"classexpected__MR__VdbVolume__std__string.html#aee0b0b94466352471bbb81369749035d",
"classexpected__std__vector__MR__FaceBitSet__std__string.html#af3ec5406e55a4213fc758aaec44594ae",
"classphmap_1_1phmap__flat__hash__map__MR__GraphEdgeId__MR__GraphEdgeId__phmap__Hash__MR__GraphEd715dd0c07d1a3acb8ee7f038605d70bd.html#a3440627c09ebfda3c12733f74facb59a",
"classphmap_1_1phmap__flat__hash__map__MR__ObjId__MR__ObjId__phmap__Hash__MR__ObjId__phmap__Equal60e0317097ba89aafc599cc625ee3a26.html#a33105ae0f23bc380a30aa15a75d3d0e5",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__int__phmap__Hash__MR__UndirectedEdge1c615373b1fd490ba7a1b7a858e67b62.html",
"classphmap_1_1phmap__flat__hash__map__MR__VoxelId__MR__VoxelId__phmap__Hash__MR__VoxelId__phmap_c667e4874bca93445a500a236563f614.html#a148e4baa88295bb6d228c488dc0b437d",
"classstd__array__MR__PreciseVertCoords2__4.html#a88ef2ead3abcd0f5e70d5b8039d7192f",
"classstd__function__MR__Vector2f__from__const__MR__Vector2i__ref.html#af7374b0ed986c25271b2ee621ec720d3",
"classstd__function__float__from__MR__UndirectedEdgeId.html#a17a88d157398666b7f5ffce747d2d1bd",
"classstd__function__void__from__MR__VertId__const__MR__Vector3f__ref.html#a75b7d0636dd0c40f98eb158ef60062a3",
"classstd__optional__MR__ObjectComparableWithReference__ComparisonTolerance.html#a136d0ed2c6b20519f2867acd27954bdb",
"classstd__optional__std__vector__MR__SomeLocalTriangulations.html",
"classstd__pair__const__MR__RegionId__MR__RegionId.html#ad136abdf24d5939b00071632991c29d7",
"classstd__shared__ptr__MR__BasicUiRenderTask.html#a22b2a52df0e0b8608406f23c754500f5",
"classstd__shared__ptr__MR__ChangeMeshPointsAction.html#ad17ea877b8315d72ccfcbf3afa6acc36",
"classstd__shared__ptr__MR__ChangePolylineAction.html#a8b8a67e64d11e3e81aecb94496b052f7",
"classstd__shared__ptr__MR__DistanceMeasurementObject.html#a1648372d41592ecb1c52cfc87b8567bd",
"classstd__shared__ptr__MR__Object.html#acfa176b7ba637f88f373a4323d9fc875",
"classstd__shared__ptr__MR__PartialChangeMeshPointsAction.html#a6642c9aca2d8c3a6732e491d6f9e2b74",
"classstd__shared__ptr__const__MR__Mesh.html#aab14c3bb72399a26c011bc8ef5be70c0",
"classstd__variant__MR__Polynomial__double__0__MR__Polynomial__double__1__MR__Polynomial__double_355f2085f539f0809e9ed719c9982a1e.html#afb9e72961b28dd7cc8c775c1d26724ce",
"classstd__vector__MR__AffineXf3f.html#a756622d05fb6e2096f984a96b5464161",
"classstd__vector__MR__Color.html#a49233d88a56b0f946464b9d49f8d30ba",
"classstd__vector__MR__EdgeSegment.html#a4575e5581a27c216ce151ae5ef1e27d5",
"classstd__vector__MR__FeatureObjectSharedProperty.html#ac09addaa95934953098f08c6c0f04005",
"classstd__vector__MR__GraphVertId__MR__Allocator__MR__GraphVertId.html#a275758e9a864fa5a0765c11bad98214b",
"classstd__vector__MR__Image.html#abd184d159d4e8f7510adef77d88bec65",
"classstd__vector__MR__MeshOrPointsXf__MR__Allocator__MR__MeshOrPointsXf.html#ab6e2b98e107332255a0e77b4fc04162a",
"classstd__vector__MR__NodeId__MR__Allocator__MR__NodeId.html#a854719cb8737b24ff9b4befe1472f5f5",
"classstd__vector__MR__Plane3d__MR__Allocator__MR__Plane3d.html#a0344662c9cdec529ff7d67fff388ade9",
"classstd__vector__MR__SkyPatch.html#ac4444ac62560a54095da9f570d402ae5",
"classstd__vector__MR__UnorientedTriangle.html#abd471f4252c199f0e305622687f3aa39",
"classstd__vector__MR__Vector3f__MR__Allocator__MR__Vector3f.html#a0af44d1422bffae8cfa18aeb3c46bb59",
"classstd__vector__MR__VertId__MR__Allocator__MR__VertId.html#a159f439031c4f8e771f22b1c0836ea06",
"classstd__vector__char__MR__Allocator__char.html#a3cdc159cabe2c7adfc4b4ca92e5dfbf7",
"classstd__vector__int__MR__Allocator__int.html#acf3f9d654efdd634dd9605cfec5d3e15",
"classstd__vector__std__pair__MR__EdgeId__MR__EdgeId.html#a3209f9f9d11614e5fb26f37120402508",
"classstd__vector__std__shared__ptr__MR__ObjectLines.html#a10aa6d37a861ae8040ece77cbf22bde7",
"classstd__vector__std__variant__MR__Sphere3f__MR__Features__Primitives__ConeSegment__MR__Features__Primitives__Plane.html#af543f9e7731f7b122c1312f9a0f3229f",
"classstd__vector__std__vector__MR__Vector3f.html#ad5a0ff689263921a205f678057295f43",
"globals_func_q.html",
"index_8d_8mts.html#a1ea76ff6e28e6a02399f24b5ddc1772a",
"index_8d_8mts.html#a41805c3f5cf3f65235dc245ac19d999e",
"index_8d_8mts.html#a631f99e47a4c7b30781f7b0e0b036746",
"index_8d_8mts.html#a86aa95ce54e9441c77658c80e6b4dc54",
"index_8d_8mts.html#aa87ecdee3b182d54bfcb6ebd33f4e2e6",
"index_8d_8mts.html#ad07d9100c80cc4110f071967f293dc93",
"index_8d_8mts.html#af5eed73b5a662ccec050a14c93bc4b02",
"namespaceLinesSave.html#a197d115ac7d234cbb331c3d29495ff69",
"namespaceMeshSave.html#a95bf4d5da1d123c86f319b2eff24c920",
"namespaceVoxelsLoad.html#a9882b843166986b54c9ed17ee034b989"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';