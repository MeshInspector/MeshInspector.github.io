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
"__all_8d_8mts.html#a1f002c0a8490afb2f5dd692e7d9b922d",
"__all_8d_8mts.html#a2e9d7335d413c44a696eec45ee3abec0",
"__all_8d_8mts.html#a403828adb1a9fe530a13fb1ca7d1b70c",
"__all_8d_8mts.html#a5248b08e02bf0b3180455116d9530c4a",
"__all_8d_8mts.html#a67bfd133d3e5a09585ef7ae4c981ad34",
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
"classNesting_1_1Nesting3mfParams.html#ad4bb414ab88dc939fef18680c630bec6",
"classNoDefInit__MR__Id__MR__SurfaceDistanceStartTag.html#a5f34dd729434c028d7e70a9425c12a5d",
"classNodeNode.html#a0d90bd5c69b68d94944c1e57e39af3a2",
"classObject.html#a4597cd313dc10980315cb049f8c448df",
"classObjectDistanceMap.html#ad5aa80d82862e69d1c33af9b21c75729",
"classObjectLabel.html#a73ef7a58d232e5e584a95e85ca3d3ecc",
"classObjectLinesHolder.html#a59451260b82d10613919532366659c57",
"classObjectMesh.html#ae04c2057de6e646bb839a50d0c27227d",
"classObjectPoints.html#a17fadf9d0da7206cc68599fc78e37d28",
"classObjectPointsHolder.html#aef6126fd8719aebdbeb0e77fb0307994",
"classObjectVoxels.html#ae4b2df3301d3474f1a3f67cc97acd62b",
"classPartialChangeMeshDataAction.html#a7033b90debb853ca8470b00e8117acc5",
"classPlaneObject.html#a18dcfe47c516f44a96e86396d081c779",
"classPointCloudRelaxParams.html#ae04dd750b8ff0219abf698b1d777eb2a",
"classPointObject.html#ae6258e4c137a8a06183e142458371669",
"classPointsToMeshParameters.html#a20f60f98a103d691fd7e9498c9e1a8f7",
"classPolylineTopology.html#a4b254e6ebc7f946de54479473ed7fe48",
"classQuadraticForm2d.html#aa64f0b21c995bd7caf8c7d8a47682db9",
"classRaster.html#ad39e894cfb2b60b6b7b3f6e396e36a5d",
"classRigidScaleXf3d.html#ad060bb57f4cca56d47f0346d7eb7e75a",
"classSegmentSegmentIntersectResult.html#a0cf452caf6acb3e76b96581113ab08ce",
"classSimpleSegmentBdData.html#a098c402e5776ad26581616c07b519c0a",
"classSphereObject.html#a3efe06ab5c996e134b1183cc884b7fd8",
"classSymMatrix2f.html#a88d5987c4f059a84ed9b73991bc87c3a",
"classSymMatrix4d.html#afb30435a847bf3fba1b30ca682cdd1b6",
"classTexturePerFace.html#a5238aff8fdcbc47bcaa54720689cf4be",
"classTriTriDistanceParams__float.html",
"classTypedBitSet__MR__Id__MR__ICPElemtTag.html#a3ef8bea07184ba9196ff6c99558e3a83",
"classUndirectedEdgeBitSet.html#a48e633a0f911cae0a594285437d572ff",
"classUndirectedEdgeUndirectedEdge.html#a48b6bdfa475d6288e3f92a7e6b9501a2",
"classVector3__unsigned__char.html#a713e4ddaf9c6ea085ef82308cd030bd1",
"classVector__MR__AABBTreeNode__MR__AABBTreeTraits__MR__UndirectedEdgeTag__MR__Box3f__MR__NodeId.html#ae4d2ad531926c84ee2421bb61b6dce6a",
"classVector__MR__Box3f__MR__NodeId.html#a4d5b0ce5eb55690a1dc155def531cf73",
"classVector__MR__EdgeId__MR__VertId.html#a995d8a0b87aa2591bb32f9ee20412c94",
"classVector__MR__GraphVertId__MR__GraphVertId.html#aef0b79ba9ce152767bdf87409488de84",
"classVector__MR__Line3d.html#a5888ae989bf857913ff57423666e31f5",
"classVector__MR__Nesting__NestingResult__MR__ObjId.html#a1589f449676f64d26ab45b45998fd9d1",
"classVector__MR__OneMeshIntersection.html#a70137c3ca6a0891bf87a1de7bac052f7",
"classVector__MR__RegionId__MR__RegionId.html#aa77fc8daa99b2daef0dca30f14ff087e",
"classVector__MR__Vector2d__MR__VertId.html#ad10fb1836328a8213d7559c12fbceb05",
"classVector__MR__Vector__MR__Vector__MR__ICPGroupPairs__MR__Id__MR__ICPElemtTag__MR__Id__MR__ICPElemtTag__int.html#a244c8645249394bc6ce34d9dd81fadb5",
"classVector__MR__VertId__MR__Id__MR__SurfaceDistanceStartTag.html#a6c3c28f5d74dd2c454af2e55e8c72006",
"classVector__char__MR__VertId.html#a9af66361ac1cbc7b0ad05e099868f5b3",
"classVector__int__MR__FaceId.html#aa285db6004654997d38daab15471e9ca",
"classVector__int__MR__VertId.html#ac0f7657731a0fb641e6dab37501b8ff4",
"classVector__std__vector__MR__EdgePoint__MR__VertId.html#a03d08be6ca4ea11d209e36a138c55ccd",
"classVertBitSet.html",
"classVertCoordsDiff.html#ac62d8d11ae82710ad7a797ba0db968b5",
"classViewportProperty__MR__Matrix3f.html#ad05bfea0ff61f310d93ca7820418ccef",
"classVoxelBitSet.html#a25ac35e738befc8811ea353fcd016d43",
"classVoxelsLoad_1_1RawParameters.html#a68b8890f1115f4cc34eaae97207a2170",
"classWholeEdgeMap.html#a24b230f2c9abba8c14481a8623ebbe25",
"classexpected__MR__LoadedObjects__std__string.html#af0ff24b671f41086cb316d9c751af8b5",
"classexpected__MR__Vector3i__std__string.html#aae3b23f691b7c7b596937fa9cb6642f7",
"classexpected__std__vector__MR__FaceFace__std__string.html#abf1087fae3b9b2ba53bdcfc5844fc4fb",
"classphmap_1_1phmap__flat__hash__map__MR__GraphEdgeId__MR__GraphEdgeId__phmap__Hash__MR__GraphEd715dd0c07d1a3acb8ee7f038605d70bd.html#a6074746808df0ad0492eb38f12809464",
"classphmap_1_1phmap__flat__hash__map__MR__ObjId__MR__ObjId__phmap__Hash__MR__ObjId__phmap__Equal60e0317097ba89aafc599cc625ee3a26.html#a623b9c5ca73e1cd10438cdddf19399b4",
"classphmap_1_1phmap__flat__hash__map__MR__UndirectedEdgeId__int__phmap__Hash__MR__UndirectedEdge1c615373b1fd490ba7a1b7a858e67b62.html#a6cf0f078b5d9a8887d6c3fac2e0fb524",
"classphmap_1_1phmap__flat__hash__map__MR__VoxelId__MR__VoxelId__phmap__Hash__MR__VoxelId__phmap_c667e4874bca93445a500a236563f614.html#a6a5a23bc85f72e630c9f65b2018ac2c4",
"classstd__array__MR__PreciseVertCoords2__6.html",
"classstd__function__MR__Vector2i__from__const__MR__Vector2f__ref.html#ae45f9bce9dcc20e1399d81c283ada2b6",
"classstd__function__float__from__MR__VertId.html#a0ad67838ed0330fa19b75a8e7279f3dd",
"classstd__function__void__from__const__MR__EdgePoint__ref.html#a4c7434d0c53b22f1fbeba4abb1b51787",
"classstd__optional__MR__ObjectMeshData.html",
"classstd__optional__std__vector__MR__SomeLocalTriangulations.html#afba1d83335a250cb8bd5ea08ba2cd1de",
"classstd__pair__const__MR__UndirectedEdgeId__MR__EdgeId.html",
"classstd__shared__ptr__MR__BasicUiRenderTask.html#a74afd92e0cef979b2a1cb61fe203fb11",
"classstd__shared__ptr__MR__ChangeMeshTexturePerFaceAction.html#a49673d3db082d95cd5eca6a22bd4978b",
"classstd__shared__ptr__MR__ChangePolylineAction.html#af871a720bc526b193f7c7e4defdcc059",
"classstd__shared__ptr__MR__DistanceMeasurementObject.html#a6d9358afbc1c445fe08412d45342c9ad",
"classstd__shared__ptr__MR__ObjectChildrenHolder.html#a2212a219b52feb13b6e177ce231d6be1",
"classstd__shared__ptr__MR__PartialChangeMeshPointsAction.html#ab880f22c46343ccec632aac880bc1f63",
"classstd__shared__ptr__const__MR__Object.html#a47c57318e838468a46ee3356c69fe7f0",
"classstd__variant__MR__Polynomial__float__0__MR__Polynomial__float__1__MR__Polynomial__float__2_ae3b0a1d42de0eaddc403a8daeed3d7f.html#a3f5b0ce9a131567759b1380199dc9e4d",
"classstd__vector__MR__AffineXf3f.html#ad77b45f20bc09a822982fefea5294b61",
"classstd__vector__MR__Color.html#a9f01949ae3b14025559ea984bedfb6f7",
"classstd__vector__MR__EdgeSegment.html#ac238bbde6523bd9c2bb494fdfa093151",
"classstd__vector__MR__Features__AlignPair.html#a17e9477cf632b1e5b77264c45e10cfb5",
"classstd__vector__MR__GraphVertId__MR__Allocator__MR__GraphVertId.html#a7ee8465124ca48f5c5430c37d33a3805",
"classstd__vector__MR__Line3Mesh__double.html#a226f324884dbddca8ace91a90aad76c0",
"classstd__vector__MR__MeshProjectionResult.html#a11ea309963aa148384008afa6dc30534",
"classstd__vector__MR__NodeId__MR__Allocator__MR__NodeId.html#acfdc4bbfca6bcf96bc67da9dcd3206ff",
"classstd__vector__MR__Plane3d__MR__Allocator__MR__Plane3d.html#a61bcf3acb3ffbd063705143b6acf192b",
"classstd__vector__MR__SliceInfo.html#a0c56b3d3b43c33b758a2b6610a231a0e",
"classstd__vector__MR__VarEdgeTri__MR__Allocator__MR__VarEdgeTri.html#a15121ef7c7af2c258a7a73062240c4a3",
"classstd__vector__MR__Vector3f__MR__Allocator__MR__Vector3f.html#a5a6d3a26966a8fee37f00eac625651d5",
"classstd__vector__MR__VertId__MR__Allocator__MR__VertId.html#a5340c315bb4304fde142193d463c4d96",
"classstd__vector__char__MR__Allocator__char.html#a685da4668b77a8792917f4cd07b8e070",
"classstd__vector__size__t.html",
"classstd__vector__std__pair__MR__EdgeId__MR__EdgeId.html#a821909490a034c660a5061e001b99d93",
"classstd__vector__std__shared__ptr__MR__ObjectLines.html#a8a93cc88d89ad331e8fcfc8ed58835a7",
"classstd__vector__std__vector__MR__EdgeId.html#a7348a175dc1d12deea1377d4593b01c0",
"classstd__vector__std__vector__MR__VertId.html#a40c21c39010ba113eed1a0f10d99b851",
"globals_func_z.html",
"index_8d_8mts.html#a1fe0b3101c2a0f3b3696797b4b510aae",
"index_8d_8mts.html#a42c69374dacfb44ca11e57ed1e3a627d",
"index_8d_8mts.html#a64a7359059f6313baafa3811e66b6918",
"index_8d_8mts.html#a8775bd1d646a5d14754fffb432cac6de",
"index_8d_8mts.html#aaa7591733c8730111cfb2fd3be942b1f",
"index_8d_8mts.html#ad1c695ba9c720b62f8d7756dd6991734",
"index_8d_8mts.html#af69674195a433787529fa37a90f06942",
"namespaceLinesSave.html#a75f312277675a77dfa16f37ddf38753a",
"namespaceMeshSave.html#aa638f132e031a2fae844044a8512f3c5",
"namespaceVoxelsLoad.html#ac9fdc4f194296f6caf986fca3655cef0"
];

var SYNCONMSG = 'click to disable panel synchronization';
var SYNCOFFMSG = 'click to enable panel synchronization';
var LISTOFALLMEMBERS = 'List of all members';